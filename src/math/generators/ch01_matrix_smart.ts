import type {
  GeneratedQuestion,
  SmartPatternDef,
  SmartStage,
} from '../types';

type Rng = () => number;

function pick<T>(arr: readonly T[], rng: Rng = Math.random): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

function shuffle<T>(arr: readonly T[], rng: Rng = Math.random): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

function fmtFrac(num: number, den: number): string {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const g = gcd(num, den);
  const n = num / g;
  const d = den / g;
  if (d === 1) return `${n}`;
  if (n < 0) return `-\\frac{${-n}}{${d}}`;
  return `\\frac{${n}}{${d}}`;
}

function m2(a: number | string, b: number | string, c: number | string, d: number | string): string {
  return `\\begin{bmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{bmatrix}`;
}

function buildShuffledOptions(
  correct: string,
  distractors: readonly string[],
  rng: Rng = Math.random
): { options: [string, string, string, string]; correctIndex: number } {
  const unique: string[] = [correct];
  for (const d of distractors) {
    if (d !== correct && !unique.includes(d)) unique.push(d);
    if (unique.length === 4) break;
  }
  let pad = 1;
  while (unique.length < 4) {
    const cand = `$${pad * 11}$`;
    if (!unique.includes(cand)) unique.push(cand);
    pad++;
  }
  const shuffled = shuffle(unique, rng);
  return {
    options: shuffled as [string, string, string, string],
    correctIndex: shuffled.indexOf(correct),
  };
}

function makeSmart(
  typeId: number,
  patternId: string,
  patternLabel: string,
  formulaIndex: number,
  formulaLabel: string,
  stage: SmartStage,
  prompt: string,
  correct: string,
  distractors: readonly string[],
  formulaUsed: string,
  whyThisValue: string,
  steps: string[],
  rng: Rng = Math.random
): GeneratedQuestion {
  const { options, correctIndex } = buildShuffledOptions(correct, distractors, rng);
  return {
    signature: `m01-smart-${typeId}-${patternId}-${stage}-${Math.floor(rng() * 1e9)}`,
    typeId,
    patternId,
    patternLabel,
    formulaIndex,
    formulaLabel,
    prompt,
    options,
    correctIndex,
    explanation: { formulaUsed, whyThisValue, steps },
  };
}

// =========================================================================
// TYPE 34 SMART: ম্যাট্রিক্সের প্রকারভেদ, বিপ্রতিসম ও সমঘাতী (6 Patterns)
// =========================================================================
const T34_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm01-t34-p1',
    label: 'বিপ্রতিসম ম্যাট্রিক্সে (x, y) নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const p = pick([1, 2, 3, 4, 5], rng);
      const q = pick([1, 2, 3, 4], rng);
      const k = pick([2, 3, 5, 7], rng);
      return makeSmart(
        34, 'm01-t34-p1', 'বিপ্রতিসম (x,y)', 0, 'প্রধান কর্ণ = 0', stage,
        `$(x, y)$ এর কোন মানের জন্য $${m2(`x-${p}`, k, -k, `y+${q}`)}$ ম্যাট্রিক্সটি বিপ্রতিসম হবে?`,
        `$(${p}, ${-q})$`,
        [`$(${-p}, ${q})$`, `$(${p}, ${q})$`, `$(0, 0)$`],
        '$A^T = -A \\Rightarrow a_{11}=0,\\; a_{22}=0$',
        'বিপ্রতিসম ম্যাট্রিক্সের প্রধান কর্ণের প্রতিটি ভুক্তি শূন্য হয়।',
        [`$x - ${p} = 0 \\Rightarrow x = ${p}$`, `$y + ${q} = 0 \\Rightarrow y = ${-q}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t34-p2',
    label: 'বিপ্রতিসম ম্যাট্রিক্সে (x, y, z) শর্ত',
    generate: (stage, rng = Math.random) => {
      const x = pick([2, 4, 6], rng);
      const k = pick([2, 3, 5], rng);
      const z = -x / 2;
      return makeSmart(
        34, 'm01-t34-p2', 'বিপ্রতিসম (x,y,z)', 0, 'কর্ণ = 0 শর্ত', stage,
        `$(x, y, z)$ এর কোন মানের জন্য $${m2('x-y', k, -k, 'x+2z')}$ একটি বিপ্রতিসম ম্যাট্রিক্স হবে?`,
        `$(${x}, ${x}, ${z})$`,
        [`$(${x}, ${-x}, ${z})$`, `$(${x}, ${x}, ${-z})$`, `$(${x + 1}, ${x}, ${z})$`],
        '$x - y = 0$ এবং $x + 2z = 0$',
        'প্রধান কর্ণের ভুক্তি শূন্য ধরে $x=y$ ও $z=-\\frac{x}{2}$ পাওয়া যায়।',
        [`$x = y = ${x}$`, `$${x} + 2(${z}) = 0$`],
        rng
      );
    },
  },
  {
    id: 'm01-t34-p3',
    label: 'বিপ্রতিসম ও প্রতিসম ম্যাট্রিক্স শনাক্তকরণ',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 5, 7], rng);
      const isSkew = rng() < 0.5;
      if (isSkew) {
        return makeSmart(
          34, 'm01-t34-p3', 'বিপ্রতিসম শনাক্ত', 0, 'A^T = -A', stage,
          'নিচের কোনটি বিপ্রতিসম (Skew-Symmetric) ম্যাট্রিক্স?',
          `$${m2(0, a, -a, 0)}$`,
          [`$${m2(a, 0, 0, a)}$`, `$${m2(0, a, a, 0)}$`, `$${m2(a, a, -a, 0)}$`],
          '$A^T = -A$',
          'প্রধান কর্ণ শূন্য এবং $a_{12} = -a_{21}$ হলেই বিপ্রতিসম।',
          [`$\\begin{bmatrix}0 & ${a} \\\\ ${-a} & 0\\end{bmatrix}^T = -\\begin{bmatrix}0 & ${a} \\\\ ${-a} & 0\\end{bmatrix}$`],
          rng
        );
      }
      return makeSmart(
        34, 'm01-t34-p3', 'প্রতিসম শনাক্ত', 0, 'A^T = A', stage,
        'নিচের কোনটি বর্গ প্রতিসম (Symmetric) ম্যাট্রিক্স?',
        `$${m2(0, -a, -a, 0)}$`,
        [`$${m2(0, -a, a, 0)}$`, `$${m2(a, 0, 1, -1)}$`, `$${m2(0, a, 0, a)}$`],
        '$A^T = A$',
        'গৌণ কর্ণের দুটি ভুক্তি সমান ($a_{12} = a_{21} = -a$) হলেই প্রতিসম।',
        [`$a_{12} = ${-a} = a_{21} \\Rightarrow A^T = A$`],
        rng
      );
    },
  },
  {
    id: 'm01-t34-p4',
    label: '২×২ সমঘাতী (Idempotent) হ্যাক',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: 2, b: 1, c: -2, d: -1 },
        { a: 3, b: 2, c: -3, d: -2 },
        { a: 4, b: 3, c: -4, d: -3 },
        { a: -1, b: 2, c: -1, d: 2 },
      ];
      const cs = pick(cases, rng);
      return makeSmart(
        34, 'm01-t34-p4', 'সমঘাতী টেস্ট', 1, 'tr=1, |A|=0', stage,
        'নিচের কোনটি সমঘাতী (Idempotent, $A^2 = A$) ম্যাট্রিক্স?',
        `$${m2(cs.a, cs.b, cs.c, cs.d)}$`,
        [
          `$${m2(cs.a, cs.b, cs.c, -cs.d)}$`,
          `$${m2(-cs.a, cs.b, cs.c, cs.d)}$`,
          `$${m2(cs.a, -cs.b, cs.c, cs.d)}$`,
        ],
        '$2\\times 2$ সমঘাতী: $\\text{tr}(A)=1$ এবং $|A|=0$',
        `একমাত্র সঠিক অপশনেই কর্ণের যোগফল $${cs.a}+(${cs.d})=1$ এবং নির্ণায়ক $0$!`,
        [`$\\text{tr}(A) = ${cs.a + cs.d} = 1$, $|A| = ${cs.a * cs.d} - (${cs.b * cs.c}) = 0$`],
        rng
      );
    },
  },
  {
    id: 'm01-t34-p5',
    label: 'স্কেলার ম্যাট্রিক্সের নির্ণায়ক |kI_n| = k^n',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 4, 5], rng);
      const n = pick([2, 3], rng);
      const val = Math.pow(k, n);
      return makeSmart(
        34, 'm01-t34-p5', 'স্কেলার নির্ণায়ক', 2, '|kI_n| = k^n', stage,
        `$A = ${k}I_{${n}}$ একটি $${n}\\times ${n}$ স্কেলার ম্যাট্রিক্স হলে $|A|$ এর মান কত?`,
        `$${val}$`,
        [`$${k * n}$`, `$${k}$`, `$${val * k}$`],
        '$|kI_n| = k^n$',
        `মুখ্য কর্ণের $${n}$টি ভুক্তিই $${k}$, তাই গুণফল $${k}^{${n}} = ${val}$।`,
        [`$|${k}I_{${n}}| = ${k}^{${n}} = ${val}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t34-p6',
    label: 'অভেদক ম্যাট্রিক্স AI^n = A ও নির্ণায়কের ডোমেইন',
    generate: (stage, rng = Math.random) => {
      const p = pick([2, 3, 4, 5], rng);
      return makeSmart(
        34, 'm01-t34-p6', 'অভেদক পাওয়ার AI^n', 1, 'I^n = I, AI = A', stage,
        `$A$ একটি $3\\times 3$ ক্রমের ম্যাট্রিক্স এবং $I$ একই ক্রমের অভেদক ম্যাট্রিক্স হলে $AI^{${p}}$ এর মান কত?`,
        '$A$',
        [`$${p}A$`, `$${p}AI$`, '$I$'],
        '$I^n = I$ এবং $AI = A$',
        'অভেদক ম্যাট্রিক্সের যেকোনো ঘাত $I$-ই হয় এবং $AI = A$।',
        [`$AI^{${p}} = A \\cdot I = A$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 35 SMART: মাত্রা (m×n), গুণন, ট্রেস ও বহুপদী f(A) (6 Patterns)
// =========================================================================
const T35_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm01-t35-p1',
    label: '(A^T + B)C বা (A + B^T)C এর মাত্রা',
    generate: (stage, rng = Math.random) => {
      const m = pick([3, 4, 5], rng);
      const n = pick([2, 4, 6].filter((v) => v !== m), rng);
      const p = pick([2, 3, 5].filter((v) => v !== n && v !== m), rng);
      return makeSmart(
        35, 'm01-t35-p1', '(A^T+B)C মাত্রা', 0, '(n×m)·(m×p) = n×p', stage,
        `$A, B, C$ ম্যাট্রিক্সগুলোর মাত্রা যথাক্রমে $${m}\\times ${n}$, $${n}\\times ${m}$ এবং $${m}\\times ${p}$ হলে $(A^T + B)C$ ম্যাট্রিক্সের মাত্রা কত?`,
        `$${n}\\times ${p}$`,
        [`$${m}\\times ${p}$`, `$${n}\\times ${m}$`, `$${p}\\times ${n}$`],
        '$A^T \\to n\\times m$, $(A^T+B) \\to n\\times m$, গুণফল $\\to n\\times p$',
        'যোগে মাত্রা অপরিবর্তিত থাকে; তারপর ভেতরের সংখ্যা কেটে বাইরের দুটো নাও।',
        [`$A^T$ ও $B$ উভয়ের মাত্রা $${n}\\times ${m}$`, `$(${n}\\times ${m})\\cdot(${m}\\times ${p}) = ${n}\\times ${p}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t35-p2',
    label: '(AB)C চেইন মাত্রা ক্যান্সেল',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4], rng);
      const b = pick([2, 3, 5], rng);
      const c = pick([3, 4, 5], rng);
      const d = pick([1, 2], rng);
      return makeSmart(
        35, 'm01-t35-p2', '(AB)C মাত্রা', 0, '(a×b)(b×c)(c×d)=a×d', stage,
        `$A, B, C$ এর মাত্রা যথাক্রমে $${a}\\times ${b}$, $${b}\\times ${c}$ এবং $${c}\\times ${d}$ হলে $(AB)C$ এর মাত্রা কত?`,
        `$${a}\\times ${d}$`,
        [`$${a}\\times ${c}$`, `$${c}\\times ${d}$`, `$${b}\\times ${d}$`],
        '$(a\\times b)(b\\times c)(c\\times d) = a\\times d$',
        'ভেতরের সব সংখ্যা কেটে প্রথমটির সারি $\\times$ শেষটির কলাম থাকলেই উত্তর!',
        [`$(AB)$ এর মাত্রা $${a}\\times ${c}$, অতএব $(AB)C$ এর মাত্রা $${a}\\times ${d}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t35-p3',
    label: 'কেলি-হ্যামিল্টন ২×২ বহুপদী A^2 + pA + qI = 0',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: 1, b: 2, c: 3, d: -4, tr: -3, det: -10 },
        { a: 2, b: 1, c: 3, d: -5, tr: -3, det: -13 },
        { a: 1, b: 3, c: 2, d: -3, tr: -2, det: -9 },
        { a: 2, b: 3, c: 1, d: -4, tr: -2, det: -11 },
      ];
      const cs = pick(cases, rng);
      const p = -cs.tr;
      const q = -cs.det;
      return makeSmart(
        35, 'm01-t35-p3', 'কেলি-হ্যামিল্টন f(A)', 1, 'A² - (tr A)A + |A|I = 0', stage,
        `যদি $A = ${m2(cs.a, cs.b, cs.c, cs.d)}$ হয়, তবে $A^2 + ${p}A - ${q}I$ হবে একটি —`,
        'শূন্য ম্যাট্রিক্স',
        ['অভেদক ম্যাট্রিক্স', 'প্রতিসম ম্যাট্রিক্স', 'বিপ্রতিসম ম্যাট্রিক্স'],
        '$A^2 - (\\text{tr}\\,A)A + |A|I = 0$',
        `এখানে $\\text{tr}(A)=${cs.tr}$ এবং $|A|=${cs.det}$ — হুবহু কেলি-হ্যামিল্টন সমীকরণ!`,
        [`$A^2 - (${cs.tr})A + (${cs.det})I = A^2 + ${p}A - ${q}I = 0$`],
        rng
      );
    },
  },
  {
    id: 'm01-t35-p4',
    label: 'স্কেলার বহুপদী (kI)^3 - cI',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3], rng);
      const c = k * k * k - 1;
      return makeSmart(
        35, 'm01-t35-p4', '(kI)^3 - cI হ্যাক', 1, '(kI)^n = k^n I', stage,
        `$A = ${k}I_3$ হলে $A^3 - ${c}I_3 = ?$`,
        '$I_3$',
        [`$${k}I_3$`, '$A$', '$0$'],
        '$(kI)^3 = k^3 I$',
        `$${k}^3 - ${c} = ${k * k * k} - ${c} = 1$, তাই উত্তর সরাসরি $I_3$!`,
        [`$A^3 - ${c}I_3 = (${k * k * k} - ${c})I_3 = I_3$`],
        rng
      );
    },
  },
  {
    id: 'm01-t35-p5',
    label: 'সব ভুক্তি 1 হলে tr(BA) = mn হ্যাক',
    generate: (stage, rng = Math.random) => {
      const m = pick([2, 3, 4], rng);
      const n = pick([2, 3, 4], rng);
      const tr = m * n;
      return makeSmart(
        35, 'm01-t35-p5', 'ট্রেস tr(BA) হ্যাক', 2, 'tr(BA) = m·n', stage,
        `$${m}\\times ${n}$ এবং $${n}\\times ${m}$ ক্রমের দুটি ম্যাট্রিক্স $A$ ও $B$-এর সব ভুক্তি $1$ হলে $\\operatorname{tr}(BA)$ কত?`,
        `$${tr}$`,
        [`$${m + n}$`, `$${tr + m}$`, `$${m * m}$`],
        '$\\operatorname{tr}(BA) = n \\times m$',
        `$BA$ হলো $${n}\\times ${n}$ ম্যাট্রিক্স যার প্রতিটি কর্ণ-ভুক্তি $${m}$।`,
        [`$\\operatorname{tr}(BA) = ${n} \\times ${m} = ${tr}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t35-p6',
    label: 'কর্ণ ম্যাট্রিক্স গুণন ও det(AA^-1)',
    generate: (stage, rng = Math.random) => {
      const k = pick([3, 4, 5, 6], rng);
      const a = pick([2, 3, 5], rng);
      const b = pick([1, 2, 4], rng);
      const c = pick([1, 2, 3], rng);
      return makeSmart(
        35, 'm01-t35-p6', 'কর্ণ ম্যাট্রিক্স গুণ', 0, 'সারি স্কেলিং হ্যাক', stage,
        `$A = ${m2(1, 0, 0, k)}$ এবং $B = ${m2(a, 0, b, c)}$ হলে $AB = ?$`,
        `$${m2(a, 0, k * b, k * c)}$`,
        [
          `$${m2(a, 0, b, k * c)}$`,
          `$${m2(k * a, 0, b, c)}$`,
          `$${m2(a + 1, 0, b, c + k)}$`,
        ],
        '$\\text{diag}(1, k)\\cdot B$ = ১ম সারি অপরিবর্তিত, ২য় সারিকে $k$ গুণ!',
        'বামপাশে কর্ণ ম্যাট্রিক্স গুণ করলে নিজ নিজ সারিকে কর্ণ-ভুক্তি দিয়ে গুণ হয়।',
        [`১ম সারি $(${a}, 0)$, ২য় সারি $${k}(${b}, ${c}) = (${k * b}, ${k * c})$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 36 SMART: ভুক্তি নির্মাণ, অনুরাশি ও সহগুণক (6 Patterns)
// =========================================================================
const T36_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm01-t36-p1',
    label: '২×২ ভুক্তি নির্মাণ a_ij',
    generate: (stage, rng = Math.random) => {
      const k = pick([1, 2, 3], rng);
      const a11 = 2 * 1 + k * 1;
      const a12 = 1 + 2;
      const a21 = 2 + 1;
      const a22 = 2 * 2 + k * 2;
      return makeSmart(
        36, 'm01-t36-p1', 'ভুক্তি a_ij গঠন', 2, 'i=সারি, j=কলাম', stage,
        `$2\\times 2$ বর্গ ম্যাট্রিক্সে $a_{ij} = \\begin{cases} i+j, & i\\neq j \\\\ 2i+${k === 1 ? '' : k}j, & i=j \\end{cases}$ হলে ম্যাট্রিক্সটি কোনটি?`,
        `$${m2(a11, a12, a21, a22)}$`,
        [
          `$${m2(a11, a12, a21, a22 - 2)}$`,
          `$${m2(a12, a11, a22, a21)}$`,
          `$${m2(a11 + 1, a12, a21, a22)}$`,
        ],
        '$a_{11}, a_{22}$ ($i=j$) এবং $a_{12}, a_{21}$ ($i\\neq j$)',
        `আগে কর্ণ $a_{11}=${a11}$ ও $a_{22}=${a22}$ বের করলেই ৩ সেকেন্ডে মেলে।`,
        [`$a_{11}=${a11},\\; a_{12}=3,\\; a_{21}=3,\\; a_{22}=${a22}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t36-p2',
    label: '(1,3)-তম অনুরাশি (Minor) থেকে x নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const x = pick([2, 3, 4, 5], rng);
      const m = 10 - 2 * x;
      return makeSmart(
        36, 'm01-t36-p2', 'অনুরাশি M_13 থেকে x', 0, 'অনুরাশিতে চিহ্ন নেই', stage,
        `$\\begin{vmatrix} 1 & -1 & 6 \\\\ 5 & x & 1 \\\\ 2 & 2 & 1 \\end{vmatrix}$ নির্ণায়কের $(1,3)$-তম অনুরাশি $${m}$ হলে $x = ?$`,
        `$${x}$`,
        [`$${-x}$`, `$${x + 2}$`, `$${x - 1}$`],
        '$M_{13} = \\begin{vmatrix} 5 & x \\\\ 2 & 2 \\end{vmatrix} = 10 - 2x$',
        '১ম সারি ও ৩য় কলাম বাদ দিয়ে $2\\times 2$ নির্ণায়ক কষলেই উত্তর।',
        [`$10 - 2x = ${m} \\Rightarrow 2x = ${10 - m} \\Rightarrow x = ${x}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t36-p3',
    label: '(3,2)-তম সহগুণক (Cofactor) থেকে x নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const x = pick([-4, -2, 2, 4, 5], rng);
      const cof = 6 - x;
      return makeSmart(
        36, 'm01-t36-p3', 'সহগুণক C_32 থেকে x', 0, 'C_32 = -M_32', stage,
        `$\\begin{vmatrix} 1 & -1 & 3 \\\\ 2 & 1 & x \\\\ 1 & 2 & 3 \\end{vmatrix}$ নির্ণায়কের $(3,2)$-তম সহগুণক $${cof}$ হলে $x = ?$`,
        `$${x}$`,
        [`$${-x}$`, `$${x + 6}$`, `$${6 + cof}$`],
        '$C_{32} = (-1)^{3+2}\\begin{vmatrix}1 & 3 \\\\ 2 & x\\end{vmatrix} = 6 - x$',
        '$(3,2)$ বিজোড় অবস্থান তাই অনুরাশির সামনে মাইনাস ($-$) বসবে।',
        [`$-(x - 6) = ${cof} \\Rightarrow 6 - x = ${cof} \\Rightarrow x = ${x}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t36-p4',
    label: '(2,1)-তম সহগুণক থেকে x নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const x = pick([1, 2, 3, 4], rng);
      const cof = 6 * x - 3;
      return makeSmart(
        36, 'm01-t36-p4', 'সহগুণক C_21 থেকে x', 0, 'C_21 = -M_21', stage,
        `$\\begin{vmatrix} 2 & 3 & x \\\\ 0 & 3 & x \\\\ 1 & 3 & 1-x \\end{vmatrix}$ নির্ণায়কের $(2,1)$-তম সহগুণক $${cof}$ হলে $x = ?$`,
        `$${x}$`,
        [`$${x + 1}$`, `$${-x}$`, `$0$`],
        '$C_{21} = -\\begin{vmatrix}3 & x \\\\ 3 & 1-x\\end{vmatrix} = 6x - 3$',
        '$(2,1)$-এ চিহ্ন $(-1)^3 = -1$, তাই $-(3-6x) = 6x-3$।',
        [`$6x - 3 = ${cof} \\Rightarrow 6x = ${cof + 3} \\Rightarrow x = ${x}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t36-p5',
    label: 'ক্রস-সারি সহগুণক যোগফল = 0',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        { r1: '৩য়', r2: '২য়', expr: 'a_3 A_2 + b_3 B_2 + c_3 C_2' },
        { r1: '১ম', r2: '৩য়', expr: 'a_1 A_3 + b_1 B_3 + c_1 C_3' },
        { r1: '২য়', r2: '১ম', expr: 'a_2 A_1 + b_2 B_1 + c_2 C_1' },
      ];
      const p = pick(pairs, rng);
      return makeSmart(
        36, 'm01-t36-p5', 'ক্রস-সারি সহগুণক', 1, 'ভিন্ন সারি = 0', stage,
        `একটি $3\\times 3$ নির্ণায়কের ${p.r2} সারির সহগুণকগুলো $A, B, C$ হলে ${p.r1} সারির ভুক্তিগুলোর সাথে গুণফল $${p.expr} = ?$`,
        '$0$',
        ['$1$', '$-1$', '$D$'],
        '$a_i A_j + b_i B_j + c_i C_j = 0\\;(i\\neq j)$',
        'এক সারির ভুক্তি ও অন্য সারির সহগুণকের গুণফলের সমষ্টি সর্বদা শূন্য!',
        ['$i \\neq j$ হওয়ায় সরাসরি উত্তর $= 0$।'],
        rng
      );
    },
  },
  {
    id: 'm01-t36-p6',
    label: 'নির্দিষ্ট ভুক্তির সহগুণক নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4], rng);
      const b = pick([3, 4, 5], rng);
      const c = pick([-2, -3, -4], rng);
      const cof = -(a * c - b * 4);
      return makeSmart(
        36, 'm01-t36-p6', 'ভুক্তি 0 এর সহগুণক', 0, 'C_32 = -M_32', stage,
        `$\\begin{vmatrix} ${a} & -1 & ${b} \\\\ 4 & 3 & ${c} \\\\ 1 & 0 & 6 \\end{vmatrix}$ নির্ণায়কের "$0$" ভুক্তিটির সহগুণক কত?`,
        `$${cof}$`,
        [`$${-cof}$`, `$${cof + 4}$`, `$${cof - 4}$`],
        '$C_{32} = (-1)^{3+2}\\begin{vmatrix}a & b \\\\ 4 & c\\end{vmatrix}$',
        '"0"-এর অবস্থান $(3,2)$, তাই বিজোড় চিহ্ন $(-)$ সহ $2\\times 2$ কষতে হবে।',
        [`$C_{32} = -(${a}\\times(${c}) - 4\\times ${b}) = ${cof}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 37 SMART: নির্ণায়ক ১ — ব্যতিক্রমী ও ২×২ / ৩×৩ মান (6 Patterns)
// =========================================================================
const T37_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm01-t37-p1',
    label: 'ব্যতিক্রমী ২×২ মূল-যোগফল হ্যাক',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { p: 4, q: -2, b: 8, c: 2, r1: -6, r2: 4 },
        { p: -2, q: -3, b: 6, c: 2, r1: 6, r2: -1 },
        { p: -3, q: 4, b: -1, c: -8, r1: 4, r2: -5 },
        { p: 3, q: -4, b: 6, c: 5, r1: 7, r2: -6 },
        { p: -4, q: 2, b: 8, c: 2, r1: 6, r2: -4 },
      ];
      const cs = pick(cases, rng);
      const sP = cs.p >= 0 ? `p+${cs.p}` : `p${cs.p}`;
      const sQ = cs.q >= 0 ? `p+${cs.q}` : `p${cs.q}`;
      return makeSmart(
        37, 'm01-t37-p1', 'ব্যতিক্রমী মূল-হ্যাক', 0, 'মূল যোগফল = -(p+q)', stage,
        `$p$-এর কোন মানগুলোর জন্য $${m2(sP, cs.b, cs.c, sQ)}$ ম্যাট্রিক্সটি ব্যতিক্রমী হবে?`,
        `$${cs.r1}, ${cs.r2}$`,
        [`$${-cs.r1}, ${-cs.r2}$`, `$${cs.r1}, ${-cs.r2}$`, `$${-cs.r1}, ${cs.r2}$`],
        '$p_1+p_2 = -(a+d)$, $p_1 p_2 = ad - bc$',
        `মূলদ্বয়ের যোগফল $= ${cs.r1 + cs.r2}$ এবং গুণফল $= ${cs.r1 * cs.r2}$।`,
        [`$(${sP})(${sQ}) - (${cs.b * cs.c}) = 0 \\Rightarrow p = ${cs.r1}, ${cs.r2}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t37-p2',
    label: 'জিরো-সারি (0, 0, k) বিস্তার হ্যাক',
    generate: (stage, rng = Math.random) => {
      const r = pick([2, 3, 4, 5], rng);
      const k = pick([-5, -3, 4, 7], rng);
      return makeSmart(
        37, 'm01-t37-p2', 'জিরো-সারি বিস্তার', 1, 'k(x² - rx) = 0', stage,
        `$x$-এর কোন মানের জন্য $\\begin{vmatrix} x^2 & x & 2 \\\\ ${r} & 1 & 1 \\\\ 0 & 0 & ${k} \\end{vmatrix} = 0$ হবে?`,
        `$0, ${r}$`,
        [`$0, ${-r}$`, `$1, ${r}$`, `$${r}, ${r + 1}$`],
        '$k(x^2 - rx) = 0$',
        '৩য় সারির অ-শূন্য ভুক্তি ধরে বিস্তার করলেই ১ লাইনে $x(x-r)=0$!',
        [`$${k}(x^2 - ${r}x) = 0 \\Rightarrow x = 0, ${r}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t37-p3',
    label: 'অব্যতিক্রমী (Non-Singular) শর্ত',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4, 5], rng);
      return makeSmart(
        37, 'm01-t37-p3', 'অব্যতিক্রমী শর্ত', 1, '|A| ≠ 0', stage,
        `$${m2(`x+${a}`, a, -a, `x-${a}`)}$ ম্যাট্রিক্সটি অব্যতিক্রমী হওয়ার শর্ত কোনটি?`,
        '$x \\neq 0$',
        [`$x \\neq ${a}$`, `$x \\neq ${-a}$`, `$x \\neq ${a * a}$`],
        '$(x+a)(x-a) - (-a^2) = x^2 \\neq 0$',
        '$-a^2$ এবং $+a^2$ কেটে গিয়ে শুধু $x^2 \\neq 0$ থাকে!',
        [`$x^2 - ${a * a} + ${a * a} \\neq 0 \\Rightarrow x \\neq 0$`],
        rng
      );
    },
  },
  {
    id: 'm01-t37-p4',
    label: 'এক-চলক রৈখিক ব্যতিক্রমী নির্ণায়ক',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4, 5], rng);
      const b = pick([4, 5, 6], rng);
      const c = pick([3, 4, 5], rng);
      const d = pick([2, 3, 5], rng);
      const num = b * c - a * d;
      return makeSmart(
        37, 'm01-t37-p4', 'রৈখিক ব্যতিক্রমী x', 0, 'd(x+a) - bc = 0', stage,
        `$${m2(`x+${a}`, b, c, d)}$ একটি ব্যতিক্রমী ম্যাট্রিক্স হলে $x$-এর মান কত?`,
        `$${fmtFrac(num, d)}$`,
        [`$${fmtFrac(b * c + a * d, d)}$`, `$${fmtFrac(-num, d)}$`, `$${fmtFrac(num, c)}$`],
        '$d(x+a) - bc = 0 \\Rightarrow x = \\frac{bc - ad}{d}$',
        'সরাসরি আড়াআড়ি গুণ $= 0$ বসালেই ৫ সেকেন্ডে $x$ মেলে।',
        [`$${d}(x+${a}) = ${b * c} \\Rightarrow ${d}x = ${num} \\Rightarrow x = ${fmtFrac(num, d)}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t37-p5',
    label: '২য় সারি (0, 0, k) বিস্তার — চিহ্ন ট্র্যাপ!',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 4], rng);
      const val = -k * (21 - 24);
      return makeSmart(
        37, 'm01-t37-p5', '২য় সারি (0,0,k) চিহ্ন', 1, '(-1)^(2+3)·k·M_23', stage,
        `$\\begin{vmatrix} 3 & 4 & 5 \\\\ 0 & 0 & ${k} \\\\ 6 & 7 & 8 \\end{vmatrix} = ?$`,
        `$${val}$`,
        [`$${-val}$`, `$${val / 3}$`, `$0$`],
        '$(2,3)$ অবস্থানের চিহ্ন $(-1)^{2+3} = -$',
        '২য় সারি ধরে বিস্তার করলে $-k(3\\times 7 - 4\\times 6) = +3k$!',
        [`$-${k}(21 - 24) = -${k}(-3) = ${val}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t37-p6',
    label: '১-১-১ সারি নির্ণায়ক থেকে k নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const target = pick([2, 4, 5, 6], rng);
      const k = target + 7;
      return makeSmart(
        37, 'm01-t37-p6', '১-১-১ নির্ণায়কে k', 1, 'D = k - 7', stage,
        `$\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & k \\end{vmatrix}$ নির্ণায়কের মান $${target}$ হলে $k$-এর মান কত?`,
        `$${k}$`,
        [`$${k - 1}$`, `$${k - 2}$`, `$${k + 2}$`],
        '$R_2-R_1, R_3-R_1 \\Rightarrow D = k - 7$',
        'সারি বিয়োগ করলেই নির্ণায়কটি ১ লাইনে $(k - 7)$ হয়ে যায়!',
        [`$k - 7 = ${target} \\Rightarrow k = ${k}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 38 SMART: নির্ণায়ক ২ — |kA|=k^n|A|, প্রপার্টি-জিরো ও ভ্যালু-প্লাগ (6 Patterns)
// =========================================================================
const T38_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm01-t38-p1',
    label: '|kA^T| = k^n |A| (3×3 স্কেলিং)',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 4], rng);
      const detA = pick([2, 3, 5, 7], rng);
      const ans = k * k * k * detA;
      return makeSmart(
        38, 'm01-t38-p1', '|kA^T| = k³|A|', 0, '|kA^T| = k^n |A|', stage,
        `$A$ একটি $3\\times 3$ ম্যাট্রিক্স এবং $|A| = ${detA}$ হলে $|${k}A^T|$ এর মান কত?`,
        `$${ans}$`,
        [`$${k * detA}$`, `$${k * k * detA}$`, `$${ans + detA}$`],
        '$|kA^T| = k^3 |A|$',
        'মাত্রা $3\\times 3$ হওয়ায় $k^3$ বাইরে আসে এবং $|A^T|=|A|$।',
        [`$|${k}A^T| = ${k}^3 \\times ${detA} = ${k * k * k}\\times ${detA} = ${ans}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t38-p2',
    label: '|(kA)^-1| বনাম |kA^-1| হ্যাক',
    generate: (stage, rng = Math.random) => {
      const isInside = rng() < 0.5;
      if (isInside) {
        const k = pick([2, 3], rng);
        const d = pick([-7, -5, 5, 7], rng);
        const ans = fmtFrac(1, k * k * k * d);
        return makeSmart(
          38, 'm01-t38-p2', '|(kA)^-1| হ্যাক', 0, '|(kA)^-1| = 1/(k^n|A|)', stage,
          `$A$ একটি $3\\times 3$ ম্যাট্রিক্স এবং $|A| = ${d}$ হলে $|(${k}A)^{-1}|$ এর মান কত?`,
          `$${ans}$`,
          [`$${fmtFrac(1, k * d)}$`, `$${fmtFrac(k * k * k, d)}$`, `$${fmtFrac(k, d)}$`],
          '$|(kA)^{-1}| = \\frac{1}{k^3 |A|}$',
          'ইনভার্স পুরো $(kA)$-এর ওপর থাকায় $k^3$ হরে চলে যায়!',
          [`$\\frac{1}{${k}^3 \\times (${d})} = ${ans}$`],
          rng
        );
      }
      const k = pick([2, 3, 4], rng);
      const d = pick([-1, 2, -2], rng);
      const ans = fmtFrac(k * k, d);
      return makeSmart(
        38, 'm01-t38-p2', '|kA^-1| হ্যাক', 0, '|kA^-1| = k^n/|A|', stage,
        `$A$ একটি $2\\times 2$ ম্যাট্রিক্স এবং $|A| = ${d}$ হলে $\\det(${k}A^{-1})$ এর মান কত?`,
        `$${ans}$`,
        [`$${fmtFrac(1, k * k * d)}$`, `$${fmtFrac(-k * k, d)}$`, `$${fmtFrac(k, d)}$`],
        '$\\det(kA^{-1}) = \\frac{k^2}{|A|}$',
        '$2\\times 2$ ম্যাট্রিক্সে $k^2$ লবে থাকে, আর $|A^{-1}|=\\frac{1}{|A|}$।',
        [`$\\frac{${k}^2}{${d}} = ${ans}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t38-p3',
    label: 'AP সারি / log(ka) — ১-সেকেন্ড জিরো!',
    generate: (stage, rng = Math.random) => {
      const start = pick([10, 13, 15, 21], rng);
      const step = pick([1, 2, 3], rng);
      const r1 = [start, start + step, start + 2 * step];
      const r2 = [start + 3 * step, start + 4 * step, start + 5 * step];
      const r3 = [start + 6 * step, start + 7 * step, start + 8 * step];
      return makeSmart(
        38, 'm01-t38-p3', 'সমান্তর প্রগমন জিরো', 1, 'AP সারি ⇒ D = 0', stage,
        `$\\begin{vmatrix} ${r1[0]} & ${r1[1]} & ${r1[2]} \\\\ ${r2[0]} & ${r2[1]} & ${r2[2]} \\\\ ${r3[0]} & ${r3[1]} & ${r3[2]} \\end{vmatrix}$ এর মান কত?`,
        '$0$',
        ['$1$', '$-1$', `$${3 * step}$`],
        '$R_2 - R_1 = R_3 - R_2 \\Rightarrow D = 0$',
        'ভুক্তিগুলো সমান্তর প্রগমনে থাকায় দুটি বিয়োগ-সারি অভিন্ন হয়ে মান $0$ হয়!',
        [`$R_2-R_1 = (${3 * step},${3 * step},${3 * step}) = R_3-R_2 \\Rightarrow 0$`],
        rng
      );
    },
  },
  {
    id: 'm01-t38-p4',
    label: 'ত্রিভুজাকার ও |kA| কম্বো হ্যাক',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3], rng);
      const b = pick([2, 4], rng);
      const c = pick([3, 5], rng);
      const k = pick([2, 3], rng);
      const detA = a * b * c;
      const ans = k * k * k * detA;
      return makeSmart(
        38, 'm01-t38-p4', 'ত্রিভুজাকার |kA|', 2, '|A|=∏a_ii, |kA|=k³|A|', stage,
        `$A = \\begin{bmatrix} ${a} & -1 & 7 \\\\ 0 & ${b} & 4 \\\\ 0 & 0 & ${c} \\end{bmatrix}$ হলে $|${k}A|$ এর মান কত?`,
        `$${ans}$`,
        [`$${detA}$`, `$${k * detA}$`, `$${k * k * detA}$`],
        '$|A|=abc$ এবং $|kA|=k^3|A|$',
        'ঊর্ধ্ব-ত্রিভুজাকার ম্যাট্রিক্সের নির্ণায়ক শুধুই মুখ্য কর্ণের গুণফল!',
        [`$|A| = ${a}\\times ${b}\\times ${c} = ${detA}$`, `$|${k}A| = ${k}^3 \\times ${detA} = ${ans}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t38-p5',
    label: 'বর্গ-কলাম সমান হ্যাক (a, a, x / b, b, b / c, x, c)',
    generate: (stage, rng = Math.random) => {
      const sets = [
        { a: 'a', b: 'b', c: 'c', ans: '$a, c$', d: ['$a, b, c$', '$b, c$', '$a, b$'] },
        { a: '\\alpha', b: '\\beta', c: '\\theta', ans: '$\\alpha, \\theta$', d: ['$\\alpha, \\beta, \\theta$', '$\\beta, \\theta$', '$\\alpha, \\beta$'] },
        { a: 'p', b: 'm', c: 'q', ans: '$p, q$', d: ['$p, m, q$', '$m, q$', '$p, m$'] },
      ];
      const s = pick(sets, rng);
      return makeSmart(
        38, 'm01-t38-p5', 'কলাম-সমান মূল হ্যাক', 1, 'দুই কলাম সমান ⇒ 0', stage,
        `$\\begin{vmatrix} ${s.a} & ${s.a} & x \\\\ ${s.b} & ${s.b} & ${s.b} \\\\ ${s.c} & x & ${s.c} \\end{vmatrix} = 0$ হলে $x$-এর মান কোনটি?`,
        s.ans,
        s.d,
        '$x = a$ বা $x = c$ বসালে দুটি কলাম অভিন্ন হয়ে $D = 0$',
        `মাঝের সারি ধ্রুবক ($${s.b}$); তাই $x = ${s.a}$ ও $x = ${s.c}$-তে কলাম মিলে মান শূন্য!`,
        [`$D = ${s.b}(${s.a}-x)(${s.c}-x) = 0 \\Rightarrow x = ${s.a}, ${s.c}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t38-p6',
    label: 'det(A^-1) = (det A)^(k+m) সূচক সমতা',
    generate: (stage, rng = Math.random) => {
      const m = pick([2, 3, 4, 5], rng);
      const k = -1 - m;
      return makeSmart(
        38, 'm01-t38-p6', 'det(A^-1) সূচক সমতা', 0, 'det(A^-1) = (det A)^-1', stage,
        `$A$ বিপরীতযোগ্য ম্যাট্রিক্স এবং $\\det(A^{-1}) = (\\det A)^{k+${m}}$ হলে $k$-এর মান কত?`,
        `$${k}$`,
        [`$${m - 1}$`, `$${1 - m}$`, `$${-m}$`],
        '$\\det(A^{-1}) = (\\det A)^{-1}$',
        'উভয় পক্ষের ঘাত সমান বসালেই $k + m = -1$!',
        [`$k + ${m} = -1 \\Rightarrow k = ${k}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 39 SMART: অ্যাডজয়েন্ট ও ২×২ বিপরীত ম্যাট্রিক্স (6 Patterns)
// =========================================================================
const T39_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm01-t39-p1',
    label: '২×২ অ্যাডজয়েন্ট ৫-সেকেন্ড হ্যাক',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 5, 7], rng);
      const b = pick([1, 4, -2, 3], rng);
      const c = pick([2, 3, -4, 5], rng);
      const d = pick([1, 3, -6, 4], rng);
      return makeSmart(
        39, 'm01-t39-p1', '২×২ অ্যাডজয়েন্ট', 0, 'কর্ণ বদল, গৌণে মাইনাস', stage,
        `$A = ${m2(a, b, c, d)}$ হলে $\\operatorname{adj}(A) = ?$`,
        `$${m2(d, -b, -c, a)}$`,
        [
          `$${m2(d, -c, -b, a)}$`,
          `$${m2(d, b, c, a)}$`,
          `$${m2(a, -b, -c, d)}$`,
        ],
        '$\\operatorname{adj}\\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix} = \\begin{bmatrix}d & -b\\\\ -c & a\\end{bmatrix}$',
        'মুখ্য কর্ণ অদল-বদল আর গৌণ কর্ণের চিহ্ন উল্টালেই অ্যাডজয়েন্ট!',
        [`$\\operatorname{adj}(A) = ${m2(d, -b, -c, a)}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t39-p2',
    label: '২×২ বিপরীত ম্যাট্রিক্স (|A| = ±1 বা ±2)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: 3, b: 5, c: 1, d: 2, det: 1, ans: m2(2, -5, -1, 3), d1: m2(2, 5, 1, 3), d2: m2(3, -1, -5, 2), d3: m2(-2, 5, 1, -3) },
        { a: 2, b: -1, c: 5, d: -3, det: -1, ans: m2(3, -1, 5, -2), d1: m2(-3, 1, -5, 2), d2: m2(2, -1, 5, -3), d3: m2(3, 1, -5, 2) },
        { a: 8, b: -5, c: -6, d: 4, det: 2, ans: `\\frac{1}{2}${m2(4, 5, 6, 8)}`, d1: `-\\frac{1}{2}${m2(4, 5, 6, 8)}`, d2: `\\frac{1}{2}${m2(8, 5, 6, 4)}`, d3: `\\frac{1}{2}${m2(4, -6, -5, 8)}` },
        { a: 2, b: 1, c: 4, d: 3, det: 2, ans: `\\frac{1}{2}${m2(3, -1, -4, 2)}`, d1: `\\frac{1}{2}${m2(3, 1, -4, 2)}`, d2: `\\frac{1}{2}${m2(2, -1, -4, 3)}`, d3: m2(3, -1, -4, 2) },
      ];
      const cs = pick(cases, rng);
      return makeSmart(
        39, 'm01-t39-p2', '২×২ ইনভার্স A^-1', 0, 'A^-1 = (1/|A|) adj(A)', stage,
        `$A = ${m2(cs.a, cs.b, cs.c, cs.d)}$ হলে $A^{-1} = ?$`,
        `$${cs.ans}$`,
        [`$${cs.d1}$`, `$${cs.d2}$`, `$${cs.d3}$`],
        '$A^{-1} = \\frac{1}{ad-bc}\\begin{bmatrix}d & -b\\\\ -c & a\\end{bmatrix}$',
        `নির্ণায়ক $|A| = ${cs.det}$ দিয়ে অ্যাডজয়েন্টকে ভাগ করলেই উত্তর!`,
        [`$|A| = ${cs.det} \\Rightarrow A^{-1} = ${cs.ans}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t39-p3',
    label: 'A · adj(A) = |A|I ১-সেকেন্ড হ্যাক',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: 9, b: 4, c: 6, d: 3, det: 3 },
        { a: 5, b: 3, c: 3, d: 2, det: 1 },
        { a: 7, b: 2, c: 5, d: 2, det: 4 },
        { a: 6, b: 2, c: 4, d: 2, det: 4 },
      ];
      const cs = pick(cases, rng);
      return makeSmart(
        39, 'm01-t39-p3', 'A·adj(A) = |A|I', 1, 'A·adj(A) = |A|I', stage,
        `$A = ${m2(cs.a, cs.b, cs.c, cs.d)}$ হলে $A\\cdot\\operatorname{adj}(A) = ?$`,
        `$${m2(cs.det, 0, 0, cs.det)}$`,
        [
          `$${m2(cs.d, -cs.b, -cs.c, cs.a)}$`,
          `$${m2(1, 0, 0, 1)}$`,
          `$${m2(0, cs.det, cs.det, 0)}$`,
        ],
        '$A\\cdot\\operatorname{adj}(A) = |A|I$',
        'অ্যাডজয়েন্ট বের করার দরকারই নেই—শুধু $|A|$ বের করে কর্ণে বসাও!',
        [`$|A| = ${cs.a * cs.d} - ${cs.b * cs.c} = ${cs.det} \\Rightarrow ${cs.det}I$`],
        rng
      );
    },
  },
  {
    id: 'm01-t39-p4',
    label: '|adj(A)| = |A|^(n-1) হ্যাক',
    generate: (stage, rng = Math.random) => {
      const a = pick([-1, 2, 3], rng);
      const b = pick([-3, -2, 1], rng);
      const c = pick([4, 3, -2], rng);
      const d = pick([2, 5, 4], rng);
      const det = a * d - b * c;
      return makeSmart(
        39, 'm01-t39-p4', '|adj(A)| নির্ণয়', 1, '|adj(A)| = |A|^(n-1)', stage,
        `$A = ${m2(a, b, c, d)}$ হলে $|\\operatorname{adj}(A)|$ কত হবে?`,
        `$${det}$`,
        [`$${det * det}$`, `$${-det}$`, `$${det + 2}$`],
        '$|\\operatorname{adj}(A)| = |A|^{2-1} = |A|$',
        '$2\\times 2$ ম্যাট্রিক্সের জন্য $|\\operatorname{adj}(A)|$ সবসময় $|A|$-এর সমান!',
        [`$|A| = (${a})(${d}) - (${b})(${c}) = ${det}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t39-p5',
    label: 'A ও A^-1 থেকে x নির্ণয় (AA^-1 = I)',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 4], rng);
      const m = pick([1, 3, 5], rng);
      const ans = fmtFrac(m, k);
      return makeSmart(
        39, 'm01-t39-p5', 'AA^-1 = I থেকে x', 2, '(1,1) ভুক্তি গুণ = 1', stage,
        `$A = ${m2(`${k}x`, 0, 'x', 'x')}$ এবং $A^{-1} = ${m === 1 ? '' : `\\frac{1}{${m}}`}${m2(1, 0, -1, k)}$ হলে $x = ?$`,
        `$${ans}$`,
        [`$${fmtFrac(k, m)}$`, `$${fmtFrac(-m, k)}$`, `$${m}$`],
        '$(A\\cdot A^{-1})_{11} = 1$',
        `$(1,1)$ ভুক্তির গুণফল $\\frac{${k}x}{${m}} = 1$ বসালেই ৩ সেকেন্ডে $x$!`,
        [`$${k}x = ${m} \\Rightarrow x = ${ans}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t39-p6',
    label: 'রোটেশন ও কাল্পনিক (i) ম্যাট্রিক্স ইনভার্স',
    generate: (stage, rng = Math.random) => {
      const isRot = rng() < 0.5;
      if (isRot) {
        return makeSmart(
          39, 'm01-t39-p6', 'রোটেশন ইনভার্স', 1, 'R(θ)^-1 = R(θ)^T', stage,
          `$${m2('\\cos\\theta', '\\sin\\theta', '-\\sin\\theta', '\\cos\\theta')}$ এর বিপরীত ম্যাট্রিক্স কোনটি?`,
          `$${m2('\\cos\\theta', '-\\sin\\theta', '\\sin\\theta', '\\cos\\theta')}$`,
          [
            `$${m2('\\cos\\theta', '-\\sin\\theta', '-\\sin\\theta', '\\cos\\theta')}$`,
            `$${m2('\\sin\\theta', '\\cos\\theta', '-\\sin\\theta', '\\cos\\theta')}$`,
            `$${m2('\\cos\\theta', '\\sin\\theta', '\\sin\\theta', '\\cos\\theta')}$`,
          ],
          '$|R|=\\cos^2\\theta+\\sin^2\\theta=1 \\Rightarrow R^{-1}=R^T$',
          'রোটেশন ম্যাট্রিক্সের নির্ণায়ক $1$, তাই শুধু ট্রান্সপোজ করলেই ইনভার্স!',
          ['গৌণ কর্ণের চিহ্ন বদলালেই $R^{-1}$ পাওয়া যায়।'],
          rng
        );
      }
      return makeSmart(
        39, 'm01-t39-p6', 'i-ম্যাট্রিক্স ইনভার্স', 0, '|A| = i²-2i² = +1', stage,
        `$i^2 = -1$ হলে $${m2('i', 'i', '2i', 'i')}$ এর বিপরীত ম্যাট্রিক্স কোনটি?`,
        `$${m2('i', '-i', '-2i', 'i')}$`,
        [
          `$${m2('i', '-i', '2i', '-i')}$`,
          `$${m2('-i', '2i', 'i', '-i')}$`,
          `$${m2('i', '2i', 'i', 'i')}$`,
        ],
        '$|A| = i^2 - 2i^2 = -i^2 = +1$',
        'নির্ণায়ক $+1$ হওয়ায় শুধু গৌণ কর্ণে মাইনাস বসালেই সরাসরি ইনভার্স!',
        [`$A^{-1} = \\frac{1}{1}${m2('i', '-i', '-2i', 'i')}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 40 SMART: ক্রেমারের নিয়ম ও সমীকরণ জোট (6 Patterns)
// =========================================================================
const T40_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm01-t40-p1',
    label: 'জিরো-ভুক্তি AX = B ৩-সেকেন্ড সলভ',
    generate: (stage, rng = Math.random) => {
      const x = pick([1, 2, 3], rng);
      const y = pick([0, 1, 2, 3], rng);
      const a = pick([2, 3], rng);
      const b = pick([1, 2, 3], rng);
      const c = pick([2, 4], rng);
      const r1 = a * x + b * y;
      const r2 = c * x;
      return makeSmart(
        40, 'm01-t40-p1', 'জিরো-ভুক্তি AX=B', 2, '২য় সমীকরণে 1-ধাপে x', stage,
        `$A = ${m2(a, b, c, 0)},\\; B = \\begin{bmatrix}${r1}\\\\ ${r2}\\end{bmatrix},\\; X = \\begin{bmatrix}x\\\\ y\\end{bmatrix}$ এবং $AX = B$ হলে $(x, y) = ?$`,
        `$(${x}, ${y})$`,
        [`$(${y}, ${x})$`, `$(${x + 1}, ${y})$`, `$(${x}, ${y + 1})$`],
        '$cx = r_2 \\Rightarrow x$, তারপর $ax+by=r_1 \\Rightarrow y$',
        '২য় সারিতে $0$ থাকায় ক্রেমার ছাড়াই ৩ সেকেন্ডে $x$ ও $y$ মেলে!',
        [`$${c}x = ${r2} \\Rightarrow x = ${x}$`, `$${a}(${x}) + ${b}y = ${r1} \\Rightarrow y = ${y}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t40-p2',
    label: 'অসংখ্য সমাধানের শর্ত (k নির্ণয়)',
    generate: (stage, rng = Math.random) => {
      const m = pick([2, 3, 4], rng);
      const c = pick([2, 3, 5], rng);
      const k = m * c;
      return makeSmart(
        40, 'm01-t40-p2', 'অসংখ্য সমাধান k', 1, 'a₁/a₂ = b₁/b₂ = c₁/c₂', stage,
        `$k$-এর কোন মানের জন্য $x - y = ${c}$ এবং $${m}x - ${m}y = k$ সমীকরণ জোটের অসংখ্য সমাধান বিদ্যমান?`,
        `$k = ${k}$`,
        [`$k \\neq ${k}$`, `$k = ${fmtFrac(c, m)}$`, `$k = ${-k}$`],
        '$\\frac{1}{m} = \\frac{-1}{-m} = \\frac{c}{k}$',
        'অসংখ্য সমাধানে সহগ ও ধ্রুবকের অনুপাত সমান হতে হবে।',
        [`$\\frac{1}{${m}} = \\frac{${c}}{k} \\Rightarrow k = ${k}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t40-p3',
    label: 'কোনো সমাধান না থাকার শর্ত',
    generate: (stage, rng = Math.random) => {
      const m = pick([2, 3, 4], rng);
      const b = pick([2, 3, 5], rng);
      const k = m * b;
      return makeSmart(
        40, 'm01-t40-p3', 'কোনো সমাধান নেই', 1, 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂', stage,
        `$x + ${b}y = 5$ এবং $${m}x + ky = 7$ সমীকরণ জোটের কোনো সমাধান না থাকলে $k$-এর মান কত?`,
        `$${k}$`,
        [`$${-k}$`, `$${b + m}$`, `$${fmtFrac(b, m)}$`],
        '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}$',
        'সমান্তরাল রেখায় $x, y$-এর সহগ অনুপাত সমান কিন্তু ধ্রুবক অনুপাত অসমান।',
        [`$\\frac{1}{${m}} = \\frac{${b}}{k} \\Rightarrow k = ${k}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t40-p4',
    label: 'ধ্রুবক ডানপাশে নিয়ে Δ_x নির্ণয় (Sign Trap!)',
    generate: (stage, rng = Math.random) => {
      const c1 = pick([1, 2, 3], rng);
      const c2 = pick([2, 3, 4], rng);
      // 2x + y + c1 = 0 => 2x + y = -c1; x - y + c2 = 0 => x - y = -c2
      // Delta_x = | -c1  1 ; -c2  -1 | = c1 + c2
      const dx = c1 + c2;
      return makeSmart(
        40, 'm01-t40-p4', 'ক্রেমার Δ_x চিহ্ন হ্যাক', 0, 'ax+by = c আকারে সাজাও', stage,
        `$2x + y + ${c1} = 0$ ও $x - y + ${c2} = 0$ হলে ক্রেমারের নিয়মে $\\Delta_x$-এর মান কত?`,
        `$${dx}$`,
        [`$${-dx}$`, `$${c1 - c2}$`, `$${2 * dx}$`],
        '$\\Delta_x = \\begin{vmatrix}-c_1 & 1 \\\\ -c_2 & -1\\end{vmatrix} = c_1 + c_2$',
        'ধ্রুবক ডানপাশে না নিলে চিহ্ন উল্টে যেত—ডানপাশে নিয়ে তবেই নির্ণায়ক বসাও!',
        [`$2x+y=${-c1},\\; x-y=${-c2} \\Rightarrow \\Delta_x = (-${c1})(-1) - (1)(-${c2}) = ${dx}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t40-p5',
    label: '২×২ AX = B দ্রুত সমাধান',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: 4, b: 2, c: 3, d: 5, x: 2, y: -1 },
        { a: 2, b: 1, c: 1, d: 3, x: 1, y: 2 },
        { a: 3, b: 2, c: 1, d: 4, x: 2, y: 1 },
        { a: 5, b: 2, c: 2, d: 3, x: 1, y: 2 },
      ];
      const cs = pick(cases, rng);
      const r1 = cs.a * cs.x + cs.b * cs.y;
      const r2 = cs.c * cs.x + cs.d * cs.y;
      return makeSmart(
        40, 'm01-t40-p5', '২×২ AX=B সমাধান', 2, 'অপশন বসিয়ে দ্রুত চেক', stage,
        `$A = ${m2(cs.a, cs.b, cs.c, cs.d)},\\; B = \\begin{bmatrix}${r1}\\\\ ${r2}\\end{bmatrix}$ এবং $AX = B$ হলে $(x, y) = ?$`,
        `$(${cs.x}, ${cs.y})$`,
        [`$(${cs.y}, ${cs.x})$`, `$(${-cs.x}, ${cs.y})$`, `$(${cs.x}, ${-cs.y})$`],
        'প্রথম সমীকরণে অপশন বসিয়ে ৫ সেকেন্ডে যাচাই করো!',
        `$(${cs.x}, ${cs.y})$ বসালে $${cs.a}(${cs.x})+${cs.b}(${cs.y})=${r1}$ এবং $${cs.c}(${cs.x})+${cs.d}(${cs.y})=${r2}$ মিলে যায়।`,
        [`$x = ${cs.x},\\; y = ${cs.y}$`],
        rng
      );
    },
  },
  {
    id: 'm01-t40-p6',
    label: '৩-চলক সমীকরণ অপশন-টেস্ট হ্যাক',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { x: 2, y: 2, z: 1, eq1: 'x+2y-z=5', eq2: '3x-y+3z=7', eq3: '2x+3y+z=11' },
        { x: 1, y: 2, z: 3, eq1: 'x+y+z=6', eq2: '2x-y+z=3', eq3: 'x+2y-z=2' },
        { x: 3, y: 1, z: 2, eq1: 'x+y+z=6', eq2: 'x-y+z=4', eq3: '2x+y-z=5' },
      ];
      const cs = pick(cases, rng);
      return makeSmart(
        40, 'm01-t40-p6', '৩-চলক অপশন-টেস্ট', 2, 'প্রথম সমীকরণে মান বসাও', stage,
        `$${cs.eq1},\\; ${cs.eq2},\\; ${cs.eq3}$ হলে $(x, y, z) = ?$`,
        `$(${cs.x}, ${cs.y}, ${cs.z})$`,
        [
          `$(${cs.x + 1}, ${cs.y}, ${cs.z})$`,
          `$(${cs.z}, ${cs.y}, ${cs.x + 1})$`,
          `$(${-cs.x}, ${cs.y + 2}, ${cs.z})$`,
        ],
        '৩-চলকে ক্রেমার বাদ — অপশন বসিয়ে ১ম সমীকরণ চেক করো!',
        'চারটি $3\\times 3$ নির্ণায়ক কষার বদলে অপশন বসালেই ৫ সেকেন্ডে উত্তর!',
        [`$(${cs.x}, ${cs.y}, ${cs.z})$ বসালে তিনটি সমীকরণই সিদ্ধ হয়।`],
        rng
      );
    },
  },
];

export const CH01_MATRIX_SMART_GENERATORS: Record<
  number,
  readonly SmartPatternDef[]
> = {
  34: T34_SMART,
  35: T35_SMART,
  36: T36_SMART,
  37: T37_SMART,
  38: T38_SMART,
  39: T39_SMART,
  40: T40_SMART,
};
