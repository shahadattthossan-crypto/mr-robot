import type { MathChapterMeta, MathTypeItem } from '../types';

export const CH01_MATRIX_META: MathChapterMeta = {
  id: 'ch01-matrix',
  nameBn: 'ম্যাট্রিক্স ও নির্ণায়ক',
  nameEn: 'Matrices & Determinants',
  paperInfo: '১ম পত্র · অধ্যায় ১',
  examHighlight: '৩–৫ প্রশ্ন · |kA|, A⁻¹ ও ব্যতিক্রমী ৫-সেকেন্ড মাস্টার',
  typeCount: 7,
  shortDesc:
    'মাত্রা, বিপ্রতিসম, সহগুণক, ব্যতিক্রমী (|A|=0), |kA|=kⁿ|A|, ২×২ ইনভার্স ও ক্রেমারের নিয়ম — ৩৭.৫ সেকেন্ডে সলভ সিস্টেম',
};

export const CH01_MATRIX_TYPES: readonly MathTypeItem[] = [
  // =========================================================================
  // TYPE 34: ম্যাট্রিক্সের প্রকারভেদ, বিপ্রতিসম (A^T = -A) ও সমঘাতী (A^2 = A) হ্যাক
  // =========================================================================
  {
    id: 34,
    chapterId: 'ch01-matrix',
    title: 'ম্যাট্রিক্সের প্রকারভেদ, বিপ্রতিসম ($A^T=-A$) ও সমঘাতী ($A^2=A$) হ্যাক',
    tier: 'medium',
    varsityTags: ['RU', 'JU', 'CU', 'GST', 'JnU'],
    examTags: ['RU C 25-26', 'JU 25-26', 'RU C 23-24', 'CU A 21-22', 'CU A 18-19'],
    solvingCards: [
      {
        id: 'm01-t34-f1',
        label: 'প্রতিসম ও বিপ্রতিসম চেক',
        latex:
          '\\begin{gathered} \\text{প্রতিসম: } A^T = A \\\\ \\text{বিপ্রতিসম: } A^T = -A \\\\ \\Rightarrow a_{ii} = 0,\\; a_{ij} = -a_{ji} \\end{gathered}',
        note: 'বিপ্রতিসম দেখলেই প্রধান কর্ণের সব ভুক্তি $= 0$ বসিয়ে দাও!',
      },
      {
        id: 'm01-t34-f2',
        label: 'সমঘাতী, অভেদঘাতি ও শূন্যঘাতী',
        latex:
          '\\begin{gathered} \\text{সমঘাতী: } A^2 = A \\\\ \\text{অভেদঘাতি: } A^2 = I \\\\ \\text{অভেদক: } AI = IA = A,\\; I^n = I \\end{gathered}',
        note: '$2\\times 2$ সমঘাতীতে কর্ণের যোগফল $\\text{tr}(A)=1$ এবং $|A|=0$!',
      },
      {
        id: 'm01-t34-f3',
        label: 'কর্ণ, স্কেলার ও অভেদক হায়ারার্কি',
        latex:
          '\\begin{gathered} I \\subset \\text{স্কেলার } (kI) \\subset \\text{কর্ণ} \\\\ \\det(kI_n) = k^n \\\\ \\text{নির্ণায়কের ডোমেইন} = \\text{বর্গ ম্যাট্রিক্স} \\end{gathered}',
        note: 'অভেদক $I$ একসাথে কর্ণ, স্কেলার ও অভেদক—তিনটিই!',
      },
    ],
    speedShortcut:
      'বিপ্রতিসম মানে প্রধান কর্ণ $0$ ও বাকিটা উল্টো চিহ্ন; আর $2\\times 2$ সমঘাতী মানে $\\text{tr}(A)=1, |A|=0$!',
    smartLabel: 'প্রকারভেদ ও বিপ্রতিসম স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: বিপ্রতিসম (Skew-Symmetric) চাইলে প্রধান কর্ণের প্রতিটি ভুক্তি $= 0$ বসালেই ২ সেকেন্ডে $x, y, z$ বের হয়!',
      'ধাপ ২: সমঘাতী (Idempotent, $A^2=A$) অপশন টেস্টে পুরো গুণ বাদ—আগে চেক করো $\\text{tr}(A)=1$ এবং $|A|=0$ (অ-শূন্য, অ-অভেদক $2\\times 2$-এ)!',
      'ধাপ ৩: প্রতিসম (Symmetric) মানে প্রধান কর্ণের দুই পাশের ভুক্তি হুবহু সমান ($a_{12}=a_{21}$)।',
      'ধাপ ৪: $AI = A$, $AI^n = A$, আর নির্ণায়ক কেবল বর্গ (Square) ম্যাট্রিক্সেরই হয়।',
    ],
    whenAndUnits: [
      '$I = \\begin{bmatrix}1 & 0\\\\ 0 & 1\\end{bmatrix}$ হলো কর্ণ, স্কেলার এবং অভেদক—সবগুলোই।',
      'বর্গ ম্যাট্রিক্স $\\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix}$ ব্যতিক্রমী (Singular) হওয়ার শর্ত $ad - bc = 0$।',
      '$3\\times 3$ সমঘাতী টেস্টে কেবল প্রথম সারি $\\times$ প্রথম কলাম গুণ করলেই ৩টি অপশন বাদ পড়ে।',
    ],
    backgroundConcept:
      'প্রতিসম ($A^T=A$) ও বিপ্রতিসম ($A^T=-A$) হলো কর্ণের সাপেক্ষে প্রতিফলন শর্ত, আর সমঘাতী ($A^2=A$) মানে গুণ করলে ম্যাট্রিক্স অপরিবর্তিত থাকে।',
    referenceTable: {
      title: 'ম্যাট্রিক্স প্রকারভেদ ৩-সেকেন্ড চিটশিট',
      headers: ['প্রকার', 'শর্ত', 'ইনস্ট্যান্ট টেস্ট'],
      rows: [
        { cells: ['প্রতিসম (Symmetric)', '$A^T = A$', '$a_{ij} = a_{ji}$'] },
        { cells: ['বিপ্রতিসম (Skew)', '$A^T = -A$', 'কর্ণ $= 0$, $a_{ij}=-a_{ji}$'] },
        { cells: ['সমঘাতী (Idempotent)', '$A^2 = A$', '$2\\times 2$-এ $\\text{tr}=1, |A|=0$'] },
        { cells: ['ব্যতিক্রমী (Singular)', '$|A| = 0$', '$ad - bc = 0$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 25-26',
        problem: '$(x, y)$-এর কোন মানের জন্য $\\begin{bmatrix}x-2 & 3\\\\ -3 & y+1\\end{bmatrix}$ বিপ্রতিসম হবে?',
        steps: [
          { label: 'প্রধান কর্ণ $= 0$', content: '$x-2 = 0 \\Rightarrow x = 2$ এবং $y+1 = 0 \\Rightarrow y = -1$' },
        ],
        answer: '$(2, -1)$',
      },
      {
        source: 'RU C 20-21',
        problem: 'নিচের কোনটি সমঘাতী: $\\begin{bmatrix}2 & 1\\\\ -2 & -1\\end{bmatrix}$?',
        steps: [
          { label: 'ট্রেস ও নির্ণায়ক টেস্ট', content: '$\\text{tr}(A) = 2-1 = 1$ এবং $|A| = -2+2 = 0 \\Rightarrow A^2 = A$' },
        ],
        answer: '$\\begin{bmatrix}2 & 1\\\\ -2 & -1\\end{bmatrix}$',
      },
    ],
    varsityTrap:
      'বিপ্রতিসমের কর্ণের ভুক্তি সবসময় $0$—কিন্তু প্রতিসম ম্যাট্রিক্সের কর্ণে যেকোনো সংখ্যা থাকতে পারে, $0$ হতে হবে এমন নয়!',
  },

  // =========================================================================
  // TYPE 35: ম্যাট্রিক্সের মাত্রা (m×n), গুণন, ট্রেস ও বহুপদী f(A) হ্যাক
  // =========================================================================
  {
    id: 35,
    chapterId: 'ch01-matrix',
    title: 'ম্যাট্রিক্সের মাত্রা ($m\\times n$), গুণন, ট্রেস ও বহুপদী $f(A)$ হ্যাক',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'CU', 'GST', 'JnU'],
    examTags: ['CU A 25-26', 'RU C 25-26', 'RU C 24-25', 'CU A 23-24', 'GST A 22-23'],
    solvingCards: [
      {
        id: 'm01-t35-f1',
        label: 'গুণনের মাত্রা ক্যান্সেল হ্যাক',
        latex:
          '\\begin{gathered} (m\\times n)\\cdot(n\\times p) = m\\times p \\\\ (A_{m\\times n})^T \\to n\\times m \\\\ (A+B)\\text{-এ মাত্রা সমান} \\end{gathered}',
        note: 'পাশাপাশি ভেতরের সংখ্যা দুটো মিলে কেটে যাবে—বাইরের দুটোই উত্তর!',
      },
      {
        id: 'm01-t35-f2',
        label: 'কেলি-হ্যামিল্টন (Cayley) ২×২ হ্যাক',
        latex:
          '\\begin{gathered} A^2 - (\\text{tr}\\,A)A + |A|I = 0 \\\\ (kI)^n = k^n I \\\\ \\det(AA^{-1}) = \\det(I) = 1 \\end{gathered}',
        note: '$A^2$ না বের করেই $A^2 = (\\text{tr}\\,A)A - |A|I$ বসিয়ে ৫ সেকেন্ডে $f(A)$!',
      },
      {
        id: 'm01-t35-f3',
        label: 'ট্রেস ও রোটেশন পাওয়ার হ্যাক',
        latex:
          '\\begin{gathered} \\text{tr}(A) = \\sum a_{ii} \\\\ R(\\theta)^n = R(n\\theta) \\\\ (1\\text{ ভুক্তি})(p\\times q)(q\\times p) \\Rightarrow \\text{tr}=pq \\end{gathered}',
        note: 'রোটেশন ম্যাট্রিক্সের ঘাত $n$ মানে কোণ সরাসরি $n\\theta$!',
      },
    ],
    speedShortcut:
      'মাত্রায় ভেতরের সংখ্যা কেটে বাইরেরটা নাও; $2\\times 2$ বহুপদীতে $A^2=(\\text{tr}\\,A)A-|A|I$ বসালে গুণই লাগে না!',
    smartLabel: 'মাত্রা, গুণন ও f(A) স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $(A^T+B)C$-এর মাত্রা: যোগে মাত্রা বদলায় না, তাই শুধু প্রথমটির সারি $\\times$ $C$-এর কলাম নাও!',
      'ধাপ ২: $f(A)=A^2+pA+qI$ চাইলে $A^2=(\\text{tr}\\,A)A-|A|I$ বসাও—যেমন $A=\\begin{bmatrix}1 & 2\\\\ 3 & -4\\end{bmatrix}$-এ $\\text{tr}=-3, |A|=-10 \\Rightarrow A^2+3A-10I = 0$ (৩ সেকেন্ডে!)।',
      'ধাপ ৩: $A=kI$ হলে $A^3-cI = (k^3-c)I$ — কেবল সংখ্যা বিয়োগ করো!',
      'ধাপ ৪: ম্যাট্রিক্স গুণে অপশন বাদ দিতে শুধু $(1,1)$ এবং $(2,1)$ ভুক্তি হিসাব করলেই ৯০% ক্ষেত্রে উত্তর মিলে যায়।',
    ],
    whenAndUnits: [
      'প্রথমটির কলাম $\\neq$ দ্বিতীয়টির সারি হলে গুণন **অসম্ভব** ($2\\times 1$ ও $2\\times 2$ গুণ হয় না)।',
      '$\\begin{bmatrix}1 & i\\\\ -i & 1\\end{bmatrix}\\begin{bmatrix}i & -1\\\\ -1 & -i\\end{bmatrix} = 0$, কিন্তু উল্টো গুণ $BA = \\begin{bmatrix}2i & -2\\\\ -2 & -2i\\end{bmatrix}$ (ক্রম গুরুত্বপূর্ণ!)।',
      '$R(\\theta)=\\begin{bmatrix}\\cos\\theta & -\\sin\\theta\\\\ \\sin\\theta & \\cos\\theta\\end{bmatrix} \\Rightarrow R(\\theta)^2 = R(2\\theta)$।',
    ],
    backgroundConcept:
      'প্রতিটি $2\\times 2$ ম্যাট্রিক্স তার নিজস্ব বৈশিষ্ট্য সমীকরণ $\\lambda^2-(\\text{tr}\\,A)\\lambda+|A|=0$ মেনে চলে, তাই $A^2$ গুণ না করেই বহুপদী পাওয়া যায়।',
    referenceTable: {
      title: 'ম্যাট্রিক্স মাত্রা ও বহুপদী কুইক টেবিল',
      headers: ['রাশি', 'শর্ত / সূত্র', 'উদাহরণ'],
      rows: [
        { cells: ['$A_{2\\times 2}B_{2\\times 3}C_{3\\times 1}$', 'প্রান্তিক মাত্রা', '$2\\times 1$'] },
        { cells: ['$(A^T+B)C$', '$A^T$ ও $B$ সমমাত্রিক', '$5\\times 4 \\cdot 4\\times 2 = 5\\times 2$'] },
        { cells: ['$A^2 - (\\text{tr})A + |A|I$', 'সব $2\\times 2$ ম্যাট্রিক্সে', 'সর্বদা শূন্য ম্যাট্রিক্স $0$'] },
        { cells: ['$kI_3$', '$(kI_3)^n$', '$k^n I_3$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'CU A 23-24',
        problem: '$A=\\begin{bmatrix}1 & 2\\\\ 3 & -4\\end{bmatrix}$ হলে $A^2+3A-10I$ কী হবে?',
        steps: [
          { label: 'কেলি-হ্যামিল্টন হ্যাক', content: '$\\text{tr}(A)=1-4=-3$, $|A|=-4-6=-10$' },
          { label: 'সরাসরি বসাও', content: '$A^2-(-3)A+(-10)I = A^2+3A-10I = 0$ (শূন্য ম্যাট্রিক্স)' },
        ],
        answer: 'শূন্য ম্যাট্রিক্স',
      },
      {
        source: 'RU C 24-25',
        problem: '$A, B, C$-এর মাত্রা $5\\times 4, 4\\times 5, 4\\times 3$ হলে $(A+B^T)C$-এর মাত্রা?',
        steps: [
          { label: 'মাত্রা মিল', content: '$B^T$ হলো $5\\times 4 \\Rightarrow (A+B^T)$ হলো $5\\times 4$' },
          { label: 'গুণন', content: '$(5\\times 4)(4\\times 3) \\Rightarrow 5\\times 3$' },
        ],
        answer: '$5\\times 3$',
      },
    ],
    varsityTrap:
      '$AB = 0$ মানে $BA = 0$ নয়! ম্যাট্রিক্স গুণে বিনিময় বিধি খাটে না—অবশ্যই ডান-বাম ক্রম ঠিক রেখে গুণ করো।',
  },

  // =========================================================================
  // TYPE 36: ভুক্তি নির্মাণ (a_ij), অনুরাশি (M_ij) ও সহগুণক (C_ij) হ্যাক
  // =========================================================================
  {
    id: 36,
    chapterId: 'ch01-matrix',
    title: 'ভুক্তি নির্মাণ ($a_{ij}$), অনুরাশি ($M_{ij}$) ও সহগুণক ($C_{ij}$) হ্যাক',
    tier: 'medium',
    varsityTags: ['RU', 'JU', 'GST'],
    examTags: ['RU C 24-25', 'JU A 24-25', 'GST A 23-24', 'RU C 23-24', 'JU A 23-24'],
    solvingCards: [
      {
        id: 'm01-t36-f1',
        label: 'অনুরাশি vs সহগুণক চিহ্ন-বোর্ড',
        latex:
          '\\begin{gathered} C_{ij} = (-1)^{i+j} M_{ij} \\\\ \\begin{pmatrix} + & - & + \\\\ - & + & - \\\\ + & - & + \\end{pmatrix} \\end{gathered}',
        note: '$i+j$ জোড় হলে $(+)$, বিজোড় হলে $(-)$—অনুরাশিতে কোনো চিহ্ন বসে না!',
      },
      {
        id: 'm01-t36-f2',
        label: 'ক্রস-সারি সহগুণক জিরো হ্যাক',
        latex:
          '\\begin{gathered} a_i A_i + b_i B_i + c_i C_i = D \\\\ a_i A_j + b_i B_j + c_i C_j = 0 \\\\ (i \\neq j) \\end{gathered}',
        note: 'এক সারির ভুক্তি $\\times$ অন্য সারির সহগুণক $= 0$ (১ সেকেন্ডে উত্তর)!',
      },
      {
        id: 'm01-t36-f3',
        label: 'ভুক্তি $a_{ij}$ দ্রুত গঠন',
        latex:
          '\\begin{gathered} A_{2\\times 2} = \\begin{pmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\end{pmatrix} \\\\ i = \\text{সারি},\\; j = \\text{কলাম} \\end{gathered}',
        note: 'আগে শুধু $a_{11}$ ও $a_{22}$ বের করলেই ৩টি অপশন বাদ!',
      },
    ],
    speedShortcut:
      'অনুরাশিতে চিহ্ন নেই; সহগুণকে $(1,2),(2,1),(2,3),(3,2)$-এ মাইনাস! আর ভিন্ন সারির সহগুণক গুণফল $= 0$!',
    smartLabel: 'অনুরাশি, সহগুণক ও ভুক্তি স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $(i,j)$-তম অনুরাশি $M_{ij}$ = $i$-তম সারি ও $j$-তম কলাম বাদ দিয়ে বাকি $2\\times 2$ নির্ণায়ক।',
      'ধাপ ২: সহগুণক $C_{ij}$ চাইলে আগে $i+j$ দেখো—বিজোড় হলে $M_{ij}$-এর সামনে $(-)$ দাও (সবচেয়ে বেশি আসে $(1,2),(2,1),(3,2)$!)।',
      'ধাপ ৩: $a_3 A_2 + b_3 B_2 + c_3 C_2$ দেখলেই কোনো হিসাব ছাড়া $0$ দাগাও (ভিন্ন সারি)।',
      'ধাপ ৪: $a_{ij}$ শর্তযুক্ত ম্যাট্রিক্সে $a_{11}$ (যেখানে $i=j$) ও $a_{12}$ ($i\\neq j$) বের করেই অপশন মেলাও।',
    ],
    whenAndUnits: [
      'বিজোড় অবস্থান $(1,2), (2,1), (2,3), (3,2)$ হলে $C_{ij} = -M_{ij}$।',
      'জোড় অবস্থান $(1,1), (1,3), (2,2), (3,1), (3,3)$ হলে $C_{ij} = +M_{ij}$।',
      '$2\\times 2$ অ্যাডজয়েন্ট $\\operatorname{Adj}\\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix} = \\begin{bmatrix}d & -b\\\\ -c & a\\end{bmatrix}$ (সহগুণকের ট্রান্সপোজ)।',
    ],
    backgroundConcept:
      'নির্ণায়কের কোনো সারির ভুক্তিকে নিজ সারির সহগুণক দিয়ে গুণ করে যোগ করলে মান $D$, আর অন্য সারির সহগুণক দিয়ে করলে মান $0$ হয়।',
    solvedExamples: [
      {
        source: 'RU C 24-25',
        problem: '$\\begin{vmatrix}1 & -1 & 3\\\\ 2 & 1 & x\\\\ 1 & 2 & 3\\end{vmatrix}$-এর $(3,2)$-তম সহগুণক $10$ হলে $x=?$',
        steps: [
          { label: 'অনুরাশি $M_{32}$', content: '$\\begin{vmatrix}1 & 3\\\\ 2 & x\\end{vmatrix} = x - 6$' },
          { label: 'চিহ্ন $(-1)^{3+2}=-$', content: '$-(x-6) = 10 \\Rightarrow 6-x = 10 \\Rightarrow x = -4$' },
        ],
        answer: '$-4$',
      },
      {
        source: 'RU C 23-24',
        problem: '$2$য় সারির সহগুণক $A_2, B_2, C_2$ হলে $a_3 A_2 + b_3 B_2 + c_3 C_2 = ?$',
        steps: [
          { label: 'ক্রস-সারি ধর্ম', content: '৩য় সারির ভুক্তি $\\times$ ২য় সারির সহগুণক $= 0$' },
        ],
        answer: '$0$',
      },
    ],
    varsityTrap:
      'অনুরাশি (Minor) চাইলে চিহ্ন $(-1)^{i+j}$ গুণ কোরো না—শুধু সহগুণক (Cofactor) চাইলেই চিহ্ন বসাবে!',
  },

  // =========================================================================
  // TYPE 37: নির্ণায়ক ১ — ব্যতিক্রমী (|A|=0), অব্যতিক্রমী ও ২×২ / ৩×৩ মান-নির্ণয়
  // =========================================================================
  {
    id: 37,
    chapterId: 'ch01-matrix',
    title: 'নির্ণায়ক ১: ব্যতিক্রমী ($|A|=0$), অব্যতিক্রমী ও $2\\times 2 / 3\\times 3$ মান',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['JU 25-26', 'CU A 24-25', 'JU A 24-25', 'RU C 22-23', 'RU C 21-22'],
    solvingCards: [
      {
        id: 'm01-t37-f1',
        label: 'ব্যতিক্রমী ও মূল-যোগফল হ্যাক',
        latex:
          '\\begin{gathered} \\begin{vmatrix}x+p & b \\\\ c & x+q\\end{vmatrix} = 0 \\\\ \\Rightarrow x_1 + x_2 = -(p+q) \\\\ x_1 x_2 = pq - bc \\end{gathered}',
        note: 'দ্বিঘাত না কষেই মূলদ্বয়ের যোগফল $-(p+q)$ দেখে অপশন মেলাও!',
      },
      {
        id: 'm01-t37-f2',
        label: 'জিরো-সারি বিস্তার ৫-সেকেন্ড হ্যাক',
        latex:
          '\\begin{gathered} \\begin{vmatrix}a & b & c \\\\ d & e & f \\\\ 0 & 0 & k\\end{vmatrix} = k(ae-bd) \\\\ \\text{অব্যতিক্রমী} \\iff |A| \\neq 0 \\end{gathered}',
        note: 'যে সারি বা কলামে দুটি $0$ আছে, শুধু সেটার সাপেক্ষে বিস্তার করো!',
      },
      {
        id: 'm01-t37-f3',
        label: 'বিপরীতযোগ্যতা ও ত্রিকোণমিতি',
        latex:
          '\\begin{gathered} A^{-1}\\text{ নেই} \\iff |A| = 0 \\\\ \\begin{vmatrix}1 & \\cos\\theta \\\\ \\cos\\theta & 1\\end{vmatrix} = \\sin^2\\theta \\end{gathered}',
        note: '"ব্যতিক্রমী" আর "বিপরীতযোগ্য নয়"—দুটোরই শর্ত $|A|=0$!',
      },
    ],
    speedShortcut:
      '$\\begin{vmatrix}x+p & b\\\\ c & x+q\\end{vmatrix}=0$-এ মূলদ্বয়ের যোগফল $=-(p+q)$ ও গুণফল $=pq-bc$; জিরো-ভরা সারি ধরে ১ লাইনে বিস্তার!',
    smartLabel: 'ব্যতিক্রমী ও নির্ণায়ক মান স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $\\begin{bmatrix}p+4 & 8\\\\ 2 & p-2\\end{bmatrix}$ ব্যতিক্রমী হলে মূল যোগফল $=-(4-2)=-2$, গুণফল $=-8-16=-24 \\Rightarrow (-6, 4)$ ৩ সেকেন্ডে!',
      'ধাপ ২: $3\\times 3$ নির্ণায়কে দুইটি $0$ থাকলে (যেমন $(0,0,-5)$ বা $(a,0,1)$) কেবল অ-শূন্য ভুক্তিটি নিয়েই $2\\times 2$ কষো।',
      'ধাপ ৩: "বিপরীত ম্যাট্রিক্স বিদ্যমান নয়" বা "বিপরীতকরণযোগ্য নয়" মানেই ব্যতিক্রমী ($|A|=0$); "অব্যতিক্রমী" মানে $|A|\\neq 0$।',
      'ধাপ ৪: $\\begin{vmatrix}1 & 1 & 1\\\\ 1 & 2 & 3\\\\ 1 & 4 & k\\end{vmatrix}$-এ $R_2-R_1, R_3-R_1 \\Rightarrow \\begin{vmatrix}1 & 2\\\\ 3 & k-1\\end{vmatrix} = k-7$ সরাসরি!',
    ],
    whenAndUnits: [
      '২য় সারি $(0, 0, k)$ হলে অবস্থান $(2,3)$-এর চিহ্ন $(-1)^{2+3} = -$ মনে রাখো!',
      'একটি চলক $x$ দিয়ে মান শূন্য বললে অপশনের সহজ মান ($0, 1, 2$) বসিয়েও যাচাই করা যায়।',
      'দুটি সমান্তরাল ভুক্তি থাকলে $R_2-R_1$ করলে বড় সংখ্যা ছোট হয়ে যায়।',
    ],
    backgroundConcept:
      '$|A|=0$ হলে ম্যাট্রিক্সের সারিগুলো পরস্পর নির্ভরশীল হয় বলে $A^{-1}=\\frac{\\operatorname{adj}A}{|A|}$ সংজ্ঞায়িত হয় না।',
    referenceTable: {
      title: 'ভার্সিটিতে হুবহু আসা ব্যতিক্রমী মূল-হ্যাক',
      headers: ['ম্যাট্রিক্স', 'মূল যোগফল / গুণফল', 'উত্তর'],
      rows: [
        { cells: ['$\\begin{bmatrix}p+4 & 8\\\\ 2 & p-2\\end{bmatrix}$', 'যোগ $-2$, গুণ $-24$', '$-6, 4$'] },
        { cells: ['$\\begin{bmatrix}p-2 & 6\\\\ 2 & p-3\\end{bmatrix}$', 'যোগ $+5$, গুণ $-6$', '$6, -1$'] },
        { cells: ['$\\begin{bmatrix}a-3 & -1\\\\ -8 & a+4\\end{bmatrix}$', 'যোগ $-1$, গুণ $-20$', '$4, -5$'] },
        { cells: ['$\\begin{bmatrix}\\alpha+3 & 6\\\\ 5 & \\alpha-4\\end{bmatrix}$', 'যোগ $+1$, গুণ $-42$', '$7, -6$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'JU 25-26',
        problem: '$\\begin{vmatrix}a-3 & -1\\\\ -8 & a+4\\end{vmatrix} = 0$ হলে $a$ এর মান কত?',
        steps: [
          { label: 'মূল-হ্যাক', content: 'যোগফল $= -(-3+4) = -1$, গুণফল $= (-3)(4)-(-1)(-8) = -20$' },
          { label: 'উত্তর', content: '$4 + (-5) = -1$ ও $4\\times(-5)=-20 \\Rightarrow a = 4, -5$' },
        ],
        answer: '$4$ অথবা $-5$',
      },
      {
        source: 'BUP 25-26',
        problem: '$\\begin{vmatrix}x^2 & x & 2\\\\ 2 & 1 & 1\\\\ 0 & 0 & -5\\end{vmatrix} = 0$ হলে $x=?$',
        steps: [
          { label: '৩য় সারি বিস্তার', content: '$-5(x^2 - 2x) = 0 \\Rightarrow x(x-2) = 0$' },
        ],
        answer: '$0, 2$',
      },
    ],
    varsityTrap:
      '২য় সারি $(0, 0, 2)$ ধরে বিস্তার করলে $(2,3)$ অবস্থানের মাইনাস $(-2)$ দিতে ভুলো না—প্লাস ধরলে চিহ্ন উল্টে যায়!',
  },

  // =========================================================================
  // TYPE 38: নির্ণায়ক ২ — |kA|=k^n|A|, প্রপার্টি-জিরো ও ভ্যালু-প্লাগ হ্যাক
  // =========================================================================
  {
    id: 38,
    chapterId: 'ch01-matrix',
    title: 'নির্ণায়ক ২: $|kA|=k^n|A|$, প্রপার্টি-জিরো ও ভ্যালু-প্লাগ হ্যাক',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'CU', 'JnU', 'GST'],
    examTags: ['DU A 25-26', 'RU C 25-26', 'JU 25-26', 'JnU A 25-26', 'CU A 23-24'],
    solvingCards: [
      {
        id: 'm01-t38-f1',
        label: 'স্কেলার স্কেলিং ($n\\times n$) হ্যাক',
        latex:
          '\\begin{gathered} |kA| = k^n |A| \\\\ |(kA)^{-1}| = \\tfrac{1}{k^n |A|} \\\\ |kA^{-1}| = \\tfrac{k^n}{|A|},\\; |A^T|=|A| \\end{gathered}',
        note: 'মাত্রা $n$ দেখে $k$-এর ঘাত $k^n$ বসাও ($3\\times 3$-এ $k^3$, $2\\times 2$-এ $k^2$)!',
      },
      {
        id: 'm01-t38-f2',
        label: '১-সেকেন্ড জিরো (Zero) ডিটেক্টর',
        latex:
          '\\begin{gathered} \\text{সমান্তর প্রগমন (AP)} \\Rightarrow D = 0 \\\\ \\log(ka),\\; 1+\\omega+\\omega^2 \\Rightarrow D = 0 \\\\ R_i = c R_j \\text{ বা } C_1+C_2=C_3 \\Rightarrow 0 \\end{gathered}',
        note: 'ক্রমিক সংখ্যা, $\\log(2a)$, বা $1,\\omega,\\omega^2$ দেখলেই ১ সেকেন্ডে $0$!',
      },
      {
        id: 'm01-t38-f3',
        label: 'ত্রিভুজাকার, রোটেশন ও ভ্যান্ডারমন্ড',
        latex:
          '\\begin{gathered} \\text{ত্রিভুজ/কর্ণ: } |A| = \\prod a_{ii} \\\\ \\begin{vmatrix}1 & 1 & 1 \\\\ a & b & c \\\\ a^2 & b^2 & c^2\\end{vmatrix} \\\\ = (b-a)(c-a)(c-b) \\end{gathered}',
        note: 'অভেদে $(x,y,z)=(1,1,1)$ বসিয়ে অপশন মেলালেই ৫ সেকেন্ডে উত্তর!',
      },
    ],
    speedShortcut:
      '$|kA|=k^n|A|$, ক্রমিক সংখ্যা/AP বা $\\log(2a)$ বা $1+\\omega+\\omega^2$ দেখলেই $0$, আর ত্রিভুজাকার হলে মুখ্য কর্ণের গুণফল!',
    smartLabel: '|kA| ও প্রপার্টি-জিরো স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $|2A^T| = 2^3|A|$, $|(2A)^{-1}| = \\frac{1}{8|A|}$ ($3\\times 3$-এ), আর $2\\times 2$-এ $|2A^{-1}| = \\frac{4}{|A|}$!',
      'ধাপ ২: সারি/কলামে সমান্তর ধারা (যেমন $13,16,19$ বা $1,2,3/4,5,6/7,8,9$) বা $\\ln x, \\ln 2x, \\ln 3x$ দেখলেই কোনো হিসাব ছাড়া $0$ দাগাও!',
      'ধাপ ৩: $\\begin{vmatrix}a & a & x\\\\ b & b & b\\\\ c & x & c\\end{vmatrix}=0$-এ $x=a$ বসালে ১ম ও ৩য় কলাম সমান, $x=c$ বসালে ২য় ও ৩য় সারি-কলাম মিলে $0$—তাই মূল সরাসরি $a, c$!',
      'ধাপ ৪: অ্যালজেব্রিক অভেদ $\\begin{vmatrix}x+y & x & y\\\\ x & x+z & z\\\\ y & z & y+z\\end{vmatrix}$-এ $x=y=z=1$ বসালেই মান $4 = 4xyz$!',
    ],
    whenAndUnits: [
      'এক সারির $C$ গুণ অপর সারি থেকে বিয়োগ/যোগ করলে নির্ণায়কের মান **অপরিবর্তিত** থাকে।',
      'রোটেশন ম্যাট্রিক্সে $|A|=\\cos^2\\theta+\\sin^2\\theta=1$, তাই $|A^2|=1$ সব $\\theta\\in\\mathbb{R}$-এর জন্য সত্য!',
      'সাবধান: $\\begin{vmatrix}1 & -\\omega & \\omega^2\\\\ -\\omega & \\omega^2 & 1\\\\ \\omega^2 & 1 & -\\omega\\end{vmatrix}$-এ মাইনাস থাকায় মান $0$ নয়, **$-4$** হয়!',
    ],
    backgroundConcept:
      'নির্ণায়ক প্রতি সারি/কলামে রৈখিক হওয়ায় $kA$-তে $n$টি সারি থেকে $k^n$ বাইরে আসে এবং সমানুপাতিক সারি থাকলে মান শূন্য হয়।',
    referenceTable: {
      title: 'ভার্সিটি ১-সেকেন্ড নির্ণায়ক মান টেবিল',
      headers: ['প্যাটার্ন', 'সরাসরি মান', 'কারণ'],
      rows: [
        { cells: ['AP সারি ($13,16,19\\dots$)', '$0$', '$R_2-R_1 = R_3-R_2$'] },
        { cells: ['$\\log a, \\log 2a, \\log 3a$', '$0$', '$R_2-R_1=(\\log 2)$ ধ্রুবক'] },
        { cells: ['$\\begin{vmatrix}1 & \\omega & \\omega^2\\\\ \\omega & \\omega^2 & 1\\\\ \\omega^2 & 1 & \\omega\\end{vmatrix}$', '$0$', '$1+\\omega+\\omega^2=0$'] },
        { cells: ['$\\begin{vmatrix}1 & -\\omega & \\omega^2\\\\ -\\omega & \\omega^2 & 1\\\\ \\omega^2 & 1 & -\\omega\\end{vmatrix}$', '$-4$', 'মাইনাস চিহ্নে $-2-2=-4$'] },
        { cells: ['$\\begin{vmatrix}a & a & x\\\\ b & b & b\\\\ c & x & c\\end{vmatrix}=0$', '$x = a, c$', '$x=a,c$ বসালে ২ কলাম সমান'] },
      ],
    },
    solvedExamples: [
      {
        source: 'JU A 23-24',
        problem: '$A$ একটি $3\\times 3$ ম্যাট্রিক্স এবং $|A|=-7$ হলে $|(2A)^{-1}|$ কত?',
        steps: [
          { label: '$|kA|=k^n|A|$ হ্যাক', content: '$|(2A)^{-1}| = \\frac{1}{2^3 |A|} = \\frac{1}{8\\times(-7)} = -\\frac{1}{56}$' },
        ],
        answer: '$-\\frac{1}{56}$',
      },
      {
        source: 'DU A 24-25',
        problem: '$\\begin{vmatrix}bc & ca & ab\\\\ \\frac{1}{a} & \\frac{1}{b} & \\frac{1}{c}\\\\ a & b & c\\end{vmatrix} = ?$',
        steps: [
          { label: '$R_2$-কে $abc$ গুণ', content: '$R_2 \\to (bc, ca, ab) = R_1 \\Rightarrow$ দুটি সারি অভিন্ন $\\Rightarrow 0$' },
        ],
        answer: '$0$',
      },
    ],
    varsityTrap:
      '$|kA| = k^n|A|$-এ $k$ নয় $k^n$ হয়, আর $|(2A)^{-1}| = \\frac{1}{2^n|A|}$ বনাম $|2A^{-1}| = \\frac{2^n}{|A|}$ — ব্র্যাকেটের অবস্থান ভালো করে দেখো!',
  },

  // =========================================================================
  // TYPE 39: অ্যাডজয়েন্ট (adj A) ও ২×২ বিপরীত ম্যাট্রিক্স (A^-1) ৫-সেকেন্ড হ্যাক
  // =========================================================================
  {
    id: 39,
    chapterId: 'ch01-matrix',
    title: 'অ্যাডজয়েন্ট ($\\operatorname{adj} A$) ও $2\\times 2$ বিপরীত ম্যাট্রিক্স ($A^{-1}$) হ্যাক',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'CU', 'JnU', 'GST'],
    examTags: ['RU C 25-26', 'JnU A 25-26', 'JU A 24-25', 'RU C 22-23', 'JU A 23-24'],
    solvingCards: [
      {
        id: 'm01-t39-f1',
        label: '২×২ অ্যাডজয়েন্ট ও ইনভার্স হ্যাক',
        latex:
          '\\begin{gathered} \\operatorname{adj}\\!\\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix} = \\begin{bmatrix}d & -b\\\\ -c & a\\end{bmatrix} \\\\ A^{-1} = \\tfrac{1}{ad-bc}\\begin{bmatrix}d & -b\\\\ -c & a\\end{bmatrix} \\end{gathered}',
        note: 'মুখ্য কর্ণ অদল-বদল, গৌণ কর্ণে মাইনাস, তারপর নির্ণায়ক দিয়ে ভাগ!',
      },
      {
        id: 'm01-t39-f2',
        label: 'অ্যাডজয়েন্ট ধর্ম ও রোটেশন ইনভার্স',
        latex:
          '\\begin{gathered} A\\cdot\\operatorname{adj}A = |A|I \\\\ |\\operatorname{adj}A| = |A|^{n-1} \\\\ R(\\theta)^{-1} = R(\\theta)^T = R(-\\theta) \\end{gathered}',
        note: '$2\\times 2$-এ $|\\operatorname{adj}A| = |A|$ এবং রোটেশনে শুধু $\\sin\\theta$-র চিহ্ন বদলাও!',
      },
      {
        id: 'm01-t39-f3',
        label: 'গুণফলের ইনভার্স ও $x$-নির্ণয় হ্যাক',
        latex:
          '\\begin{gathered} (AB)^{-1} = B^{-1}A^{-1} \\\\ A\\cdot A^{-1} = I \\\\ |BA| = |B|\\cdot|A| \\end{gathered}',
        note: '$A$ ও $A^{-1}$ দিলে $(1,1)$ ভুক্তি গুণ $= 1$ বসিয়েই $x$!',
      },
    ],
    speedShortcut:
      '$2\\times 2$ ইনভার্সে মুখ্য কর্ণ অদল-বদল, গৌণ কর্ণের চিহ্ন উল্টাও ও $(ad-bc)$ দিয়ে ভাগ; আর $A\\cdot\\operatorname{adj}A = |A|I$!',
    smartLabel: 'অ্যাডজয়েন্ট ও ইনভার্স স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $\\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix}^{-1}$-এ আগে $|A|=ad-bc$ বের করো—এতেই অর্ধেক অপশন কাটা যাবে!',
      'ধাপ ২: $|A|$ ঋণাত্মক (যেমন $-1$ বা $-14$) হলে অ্যাডজয়েন্টের সব ভুক্তির চিহ্ন উল্টে দাও।',
      'ধাপ ৩: $A\\cdot\\operatorname{adj}A$ চাইলে অ্যাডজয়েন্ট বেরই কোরো না—শুধু $|A|$ বের করে $|A|I$ দাগাও!',
      'ধাপ ৪: $\\begin{bmatrix}i & i\\\\ 2i & i\\end{bmatrix}$-এ $|A| = i^2-2i^2 = -i^2 = +1$, তাই অ্যাডজয়েন্টটাই সরাসরি $A^{-1}$!',
    ],
    whenAndUnits: [
      '$A = \\begin{bmatrix}2x & 0\\\\ x & x\\end{bmatrix}$ ও $A^{-1}$ দিলে প্রথম সারি $\\times$ প্রথম কলাম $= 1$ বসালেই ৩ সেকেন্ডে $x$ মেলে!',
      '$|\\operatorname{adj}A| = |A|^{n-1}$: তাই $2\\times 2$-এ $|\\operatorname{adj}A| = |A|$, আর $3\\times 3$-এ $|A|^2$।',
      '$(BA)^{-1}$ চাইলে আগে $BA$ গুণ করে তার $2\\times 2$ ইনভার্স নিলেই দ্রুততম।',
    ],
    backgroundConcept:
      'সহগুণক ম্যাট্রিক্সের ট্রান্সপোজই অ্যাডজয়েন্ট ($\\operatorname{adj}A$), যা $A\\cdot\\operatorname{adj}A = |A|I$ সম্পর্ক থেকে $A^{-1}=\\frac{\\operatorname{adj}A}{|A|}$ দেয়।',
    solvedExamples: [
      {
        source: 'JnU A 25-26',
        problem: '$A=\\begin{bmatrix}2x & 0\\\\ x & x\\end{bmatrix}$ এবং $A^{-1}=\\frac{1}{3}\\begin{bmatrix}1 & 0\\\\ -1 & 2\\end{bmatrix}$ হলে $x=?$',
        steps: [
          { label: '$AA^{-1}=I$ হ্যাক', content: '$(1,1)$ ভুক্তি: $(2x)\\left(\\frac{1}{3}\\right) + 0 = 1 \\Rightarrow x = \\frac{3}{2}$' },
        ],
        answer: '$\\frac{3}{2}$',
      },
      {
        source: 'JnU A 17-18',
        problem: '$A=\\begin{bmatrix}9 & 4\\\\ 6 & 3\\end{bmatrix}$ হলে $A\\cdot\\operatorname{Adj}A = ?$',
        steps: [
          { label: '$|A|I$ হ্যাক', content: '$|A| = 27 - 24 = 3 \\Rightarrow A\\cdot\\operatorname{Adj}A = 3I = \\begin{bmatrix}3 & 0\\\\ 0 & 3\\end{bmatrix}$' },
        ],
        answer: '$\\begin{bmatrix}3 & 0\\\\ 0 & 3\\end{bmatrix}$',
      },
    ],
    varsityTrap:
      '$(AB)^{-1} = B^{-1}A^{-1}$ (উল্টো ক্রম!)—ভুলেও $A^{-1}B^{-1}$ দাগিয়ো না, আর $\\operatorname{adj}A$-তে ট্রান্সপোজের কথা ভুলো না!',
  },

  // =========================================================================
  // TYPE 40: ক্রেমারের নিয়ম (Cramer's Rule) ও সমীকরণ জোট সমাধান হ্যাক
  // =========================================================================
  {
    id: 40,
    chapterId: 'ch01-matrix',
    title: 'ক্রেমারের নিয়ম (Cramer\'s Rule) ও সমীকরণ জোট সমাধান হ্যাক',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['JU 25-26', 'GST A 23-24', 'JU A 23-24', 'CU A 20-21', 'BUP FST 21-22'],
    solvingCards: [
      {
        id: 'm01-t40-f1',
        label: 'ক্রেমারের $\\Delta, \\Delta_x, \\Delta_y$ সূত্র',
        latex:
          '\\begin{gathered} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\\\ x = \\tfrac{\\Delta_x}{\\Delta},\\; y = \\tfrac{\\Delta_y}{\\Delta} \\end{gathered}',
        note: 'ধ্রুবক $c_1, c_2$-কে অবশ্যই সমানের **ডানপাশে** নিয়ে তারপর $\\Delta_x$ লিখবে!',
      },
      {
        id: 'm01-t40-f2',
        label: 'একক, অসংখ্য ও কোনো সমাধান নেই',
        latex:
          '\\begin{gathered} \\text{একক: } \\tfrac{a_1}{a_2} \\neq \\tfrac{b_1}{b_2}\\;(\\Delta\\neq 0) \\\\ \\text{অসংখ্য: } \\tfrac{a_1}{a_2}=\\tfrac{b_1}{b_2}=\\tfrac{c_1}{c_2} \\\\ \\text{নেই: } \\tfrac{a_1}{a_2}=\\tfrac{b_1}{b_2}\\neq\\tfrac{c_1}{c_2} \\end{gathered}',
        note: 'অসংখ্য সমাধান চাইলে তিন অনুপাত সমান বসিয়ে ৩ সেকেন্ডে $k$ বের করো!',
      },
      {
        id: 'm01-t40-f3',
        label: '৩-চলক অপশন-টেস্ট ৫-সেকেন্ড হ্যাক',
        latex:
          '\\begin{gathered} AX = B \\Rightarrow \\text{অপশন চেক!} \\\\ \\Delta_x = \\begin{vmatrix}c_1 & b_1\\\\ c_2 & b_2\\end{vmatrix} \\end{gathered}',
        note: '৩-চলকের ৪টা নির্ণায়ক কষবে না—অপশনের $(x,y,z)$ প্রথম সমীকরণে বসাও!',
      },
    ],
    speedShortcut:
      'সমাধান চাইলে ক্রেমার বাদ—অপশন বসিয়ে ৫ সেকেন্ডে চেক করো; আর অসংখ্য সমাধানে $\\frac{a_1}{a_2}=\\frac{b_1}{b_2}=\\frac{c_1}{c_2}$!',
    smartLabel: 'ক্রেমার ও সমীকরণ জোট স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $AX=B$-এ কোনো ভুক্তি $0$ থাকলে (যেমন $4x+0y=4$) সেখান থেকে ১ সেকেন্ডে $x$ বের করে অন্য সমীকরণে বসাও!',
      'ধাপ ২: ৩টি সমীকরণের $(x,y,z)$ চাইলে নির্ণায়ক কষতে গেলে ২ মিনিট যাবে—সরাসরি অপশন প্রথম সমীকরণে বসিয়ে ৫ সেকেন্ডে উত্তর দাগাও!',
      'ধাপ ৩: সরাসরি $\\Delta_x$ চাইলে আগে $ax+by=c$ আকারে ধ্রুবক ডানপাশে নাও, তারপর $x$-এর কলামের জায়গায় ধ্রুবক কলাম বসাও।',
      'ধাপ ৪: অসংখ্য সমাধান $\\iff \\frac{a_1}{a_2}=\\frac{b_1}{b_2}=\\frac{c_1}{c_2}$ (সমরেখ রেখা)।',
    ],
    whenAndUnits: [
      '$2x+y+1=0$ দিলে আগে $2x+y=-1$ বানাও—ডানপাশে না নিলে $\\Delta_x$-এর চিহ্ন উল্টে যাবে!',
      'কোনো সমাধান নেই $\\iff$ রেখাদ্বয় সমান্তরাল ($\\Delta=0$ কিন্তু $\\Delta_x \\neq 0$)।',
      '$2\\times 2$ সমীকরণে অপশন থেকে $x, y$ বসালে নির্ণায়কের চেয়ে ৩ গুণ দ্রুত উত্তর মেলে।',
    ],
    backgroundConcept:
      'ক্রেমারের নিয়মে চলকের কলামকে ধ্রুবক কলাম দিয়ে প্রতিস্থাপন করে অনুপাত নিলে সমাধান মেলে, যা জ্যামিতিকভাবে রেখাদ্বয়ের ছেদবিন্দু।',
    solvedExamples: [
      {
        source: 'JU 25-26',
        problem: '$k$-এর কোন মানের জন্য $x-y=3$ ও $2x-2y=k$-এর অসংখ্য সমাধান থাকবে?',
        steps: [
          { label: 'অনুপাত হ্যাক', content: '$\\frac{1}{2} = \\frac{-1}{-2} = \\frac{3}{k} \\Rightarrow k = 6$' },
        ],
        answer: '$k = 6$',
      },
      {
        source: 'BUP FST 21-22',
        problem: '$2x+y+1=0$ ও $x-y+2=0$ হলে $\\Delta_x = ?$',
        steps: [
          { label: 'ডানপাশে নাও', content: '$2x+y=-1,\\; x-y=-2$' },
          { label: '$\\Delta_x$ বসাও', content: '$\\begin{vmatrix}-1 & 1\\\\ -2 & -1\\end{vmatrix} = 1 - (-2) = 3$' },
        ],
        answer: '$3$',
      },
    ],
    varsityTrap:
      '$ax+by+c=0$ আকারে থাকলে ধ্রুবক ডানপাশে ($-c$) না নিয়ে $\\Delta_x$ বসালে উত্তর মাইনাস হয়ে ভুল হবে!',
  },
];
