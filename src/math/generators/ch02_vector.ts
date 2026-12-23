import type { GeneratedQuestion, TypeGenerator } from '../types';
import { CH02_VECTOR_SMART_GENERATORS } from './ch02_vector_smart';

function q(
  signature: string,
  typeId: number,
  formulaIndex: number,
  formulaLabel: string,
  sourceTag: string,
  prompt: string,
  options: [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
  formulaUsed: string,
  whyThisValue: string,
  steps: string[]
): GeneratedQuestion {
  return {
    signature,
    typeId,
    formulaIndex,
    formulaLabel,
    sourceTag,
    prompt,
    options,
    correctIndex,
    explanation: { formulaUsed, whyThisValue, steps },
  };
}

// =========================================================================
// TYPE 82: মান ও অন্তর্ভুক্ত কোণ নির্ণয় (5 Verified Varsity MCQs)
// =========================================================================
const T82_QUESTIONS: GeneratedQuestion[] = [
  q(
    'm02-t82-01', 82, 0, 'গুণিতক ভেক্টর ⇒ 0°', 'JnU A 16-17',
    '$2\\hat{i} - \\hat{j} + 3\\hat{k}$ এবং $4\\hat{i} - 2\\hat{j} + 6\\hat{k}$ ভেক্টরদ্বয়ের মধ্যবর্তী কোণ কত?',
    ['$45^\\circ$', '$90^\\circ$', '$180^\\circ$', '$0^\\circ$'], 3,
    '$\\vec{B} = k\\vec{A}\\;(k>0) \\Rightarrow \\theta = 0^\\circ$',
    '২য় ভেক্টর হুবহু ১ম ভেক্টরের $+2$ গুণ — সমমুখী সমান্তরাল, তাই ২ সেকেন্ডেই $0^\\circ$!',
    ['$\\frac{4}{2} = \\frac{-2}{-1} = \\frac{6}{3} = +2 > 0$', 'সুতরাং মধ্যবর্তী কোণ $= 0^\\circ$']
  ),
  q(
    'm02-t82-02', 82, 0, 'একই অক্ষ ⇒ 0°', 'RU C 22-23 (SHIFT 1)',
    '$\\vec{P} = 6\\hat{i}$ এবং $\\vec{Q} = 7\\hat{i}$ হলে, $\\vec{P}$ ও $\\vec{Q}$ এর মধ্যবর্তী কোণ কত?',
    ['$180^\\circ$', '$120^\\circ$', '$90^\\circ$', '$0$'], 3,
    'একই অক্ষ ও একই চিহ্ন $\\Rightarrow \\theta = 0^\\circ$',
    'দুটি ভেক্টরই ধনাত্মক $x$-অক্ষ ($+\\hat{i}$) বরাবর ক্রিয়াশীল!',
    ['$\\vec{P}, \\vec{Q}$ উভয়েই $+x$ অক্ষ বরাবর $\\Rightarrow \\theta = 0$']
  ),
  q(
    'm02-t82-03', 82, 1, '|p|=|q| ⇒ 90° হ্যাক', 'CU A 18-19',
    '$\\vec{p} = 24\\hat{i} + 7\\hat{j}$ এবং $\\vec{q} = 20\\hat{i} + 15\\hat{j}$ হলে $(\\vec{p} + \\vec{q})$ এবং $(\\vec{p} - \\vec{q})$ এর অন্তর্বর্তী কোণ কত?',
    ['$90^\\circ$', '$0^\\circ$', '$120^\\circ$', '$60^\\circ$'], 0,
    '$|\\vec{p}| = |\\vec{q}| \\Rightarrow (\\vec{p}+\\vec{q})\\perp(\\vec{p}-\\vec{q})$',
    'পিথাগোরাস ত্রয়ীতে $(24,7)$ ও $(20,15)$ উভয়েরই মান $25$ — তাই সরাসরি $90^\\circ$!',
    ['$|\\vec{p}|^2 = 576+49 = 625$, $|\\vec{q}|^2 = 400+225 = 625$', '$(\\vec{p}+\\vec{q})\\cdot(\\vec{p}-\\vec{q}) = 625 - 625 = 0 \\Rightarrow 90^\\circ$']
  ),
  q(
    'm02-t82-04', 82, 0, 'i+j ও j+k কোণ', 'DU A 18-19',
    'ভেক্টর $\\vec{u} = \\hat{i} + \\hat{j}$ ও $\\vec{v} = \\hat{j} + \\hat{k}$ এর অন্তর্ভুক্ত কোণ—',
    [
      '$\\cos^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right)$',
      '$\\cos^{-1}\\left(\\frac{1}{3}\\right)$',
      '$\\cos^{-1}\\left(\\frac{1}{2}\\right)$',
      '$\\cos^{-1}\\left(\\frac{1}{\\sqrt{2}}\\right)$',
    ], 2,
    '$\\cos\\theta = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|}$',
    'শুধু $\\hat{j}$ কমন ($1$) এবং মান $\\sqrt{2}\\cdot\\sqrt{2}=2 \\Rightarrow \\cos^{-1}(\\frac{1}{2})$!',
    ['$\\cos\\theta = \\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} \\Rightarrow \\theta = \\cos^{-1}\\left(\\frac{1}{2}\\right)$']
  ),
  q(
    'm02-t82-05', 82, 0, 'লুপ্ত উপাংশে cos⁻¹', 'RU C 19-20 (Group-1)',
    '$2\\hat{i} - 3\\hat{k}$ এবং $\\hat{i} + \\hat{j} + \\hat{k}$ ভেক্টরদ্বয়ের অন্তর্ভুক্ত কোণ—',
    [
      '$\\cos^{-1}\\left(\\frac{1}{\\sqrt{39}}\\right)$',
      '$\\cos^{-1}\\left(\\frac{1}{\\sqrt{9}}\\right)$',
      '$\\cos^{-1}\\left(\\frac{-1}{\\sqrt{39}}\\right)$',
      '$\\cos^{-1}\\left(\\frac{-1}{\\sqrt{36}}\\right)$',
    ], 2,
    '$\\cos\\theta = \\frac{a_1b_1+a_2b_2+a_3b_3}{|\\vec{A}||\\vec{B}|}$',
    'ডট $= 2 + 0 - 3 = -1$ (ঋণাত্মক!) এবং হর $= \\sqrt{13}\\cdot\\sqrt{3} = \\sqrt{39}$!',
    ['$\\cos\\theta = \\frac{2-3}{\\sqrt{4+9}\\sqrt{1+1+1}} = \\frac{-1}{\\sqrt{39}} \\Rightarrow \\cos^{-1}\\left(\\frac{-1}{\\sqrt{39}}\\right)$']
  ),
];

// =========================================================================
// TYPE 83: লম্ব ও সমান্তরাল ভেক্টর শর্টকাট (5 Verified Varsity MCQs)
// =========================================================================
const T83_QUESTIONS: GeneratedQuestion[] = [
  q(
    'm02-t83-01', 83, 0, 'লম্ব দ্বিঘাত মূল-হ্যাক', 'JnU A 25-26',
    '$\\alpha$ এর কোন মানের জন্য $\\alpha\\hat{i} - 2\\hat{j} + \\hat{k}$ এবং $2\\alpha\\hat{i} - \\alpha\\hat{j} - 4\\hat{k}$ পরস্পরের লম্ব হবে?',
    ['$-2, 1$', '$-4, 1$', '$-2, -1$', '$4, 1$'], 0,
    '$\\vec{A}\\cdot\\vec{B} = 0$',
    '$\\alpha^2+\\alpha-2=0$-এ মূল যোগফল $-1$ কেবল $(-2, 1)$-এ মেলে!',
    ['$2\\alpha^2 + 2\\alpha - 4 = 0 \\Rightarrow \\alpha^2 + \\alpha - 2 = 0$', '$(\\alpha+2)(\\alpha-1) = 0 \\Rightarrow \\alpha = -2, 1$']
  ),
  q(
    'm02-t83-02', 83, 0, 'লম্ব শর্তে b-মান', 'KhU A 18-19',
    '$b\\hat{i} - 2\\hat{j} + \\hat{k}$ ও $2b\\hat{i} - b\\hat{j} - 4\\hat{k}$ ভেক্টরদ্বয় পরস্পর লম্ব হলে $b$ এর মান কত হবে?',
    ['$3, -5$', '$-2, 1$', '$-1, 2$', '$5, 7$'], 1,
    '$2b^2 + 2b - 4 = 0$',
    '$b=1$ বসালেই $2+2-4=0$ সিদ্ধ হয় — ২ সেকেন্ডে উত্তর $(-2, 1)$!',
    ['$b^2 + b - 2 = 0 \\Rightarrow (b+2)(b-1) = 0 \\Rightarrow b = -2, 1$']
  ),
  q(
    'm02-t83-03', 83, 0, 'লম্ব শর্তে λ নির্ণয়', 'CU A 18-19',
    '$\\vec{A} = 2\\hat{i} - \\lambda\\hat{j} + \\hat{k}$ এবং $\\vec{B} = \\hat{i} + 2\\hat{j} + 3\\hat{k}$ ভেক্টরদ্বয় পরস্পর লম্ব হলে, $\\lambda$ এর মান—',
    ['$\\frac{5}{2}$', '$\\frac{7}{2}$', '$\\frac{9}{2}$', '$\\frac{11}{2}$'], 0,
    '$\\vec{A}\\cdot\\vec{B} = 0$',
    '$2 - 2\\lambda + 3 = 0 \\Rightarrow 2\\lambda = 5 \\Rightarrow \\lambda = \\frac{5}{2}$!',
    ['$2(1) + (-\\lambda)(2) + 1(3) = 0$', '$2\\lambda = 5 \\Rightarrow \\lambda = \\frac{5}{2}$']
  ),
  q(
    'm02-t83-04', 83, 0, 'লম্ব শর্তে a-মান', 'RU C 20-21 (SET 1)',
    '$a$-এর মান কত হলে $a\\hat{i} - 2\\hat{j} + \\hat{k}$ এবং $2a\\hat{i} - a\\hat{j} - 4\\hat{k}$ পরস্পর লম্ব হবে?',
    ['$1, 2$', '$-1, -2$', '$2, -1$', '$-2, 1$'], 3,
    '$a^2 + a - 2 = 0$',
    'মূল যোগফল $= -1$ এবং গুণফল $= -2$ কেবল $(-2, 1)$-এ!',
    ['$2a^2 + 2a - 4 = 0 \\Rightarrow a^2 + a - 2 = 0 \\Rightarrow a = -2, 1$']
  ),
  q(
    'm02-t83-05', 83, 2, 'xy-তলে লম্ব একক ভেক্টর', 'RU C 18-19',
    '$xy$ তলের সমান্তরাল এবং $2\\hat{i} - 2\\hat{j} + 6\\hat{k}$ এর সাথে সমকোণে অবস্থিত একক ভেক্টর কোনটি?',
    [
      '$\\pm\\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}}$',
      '$\\pm\\frac{\\sqrt{k}}{\\sqrt{2}}$',
      '$\\pm\\frac{\\hat{i}+\\hat{j}}{\\sqrt{44}}$',
      '$\\pm\\frac{\\hat{i}+\\hat{j}}{2\\sqrt{2}}$',
    ], 0,
    '$\\pm\\frac{b\\hat{i}-a\\hat{j}}{\\sqrt{a^2+b^2}}$',
    '$xy$-তলে $\\hat{k}=0$; $(2,-2)$-এর লম্ব $(1,1)$, একক করতে $\\div\\sqrt{2}$!',
    ['$2a - 2b = 0 \\Rightarrow a = b$', 'একক ভেক্টর $= \\pm\\frac{\\hat{i}+\\hat{j}}{\\sqrt{1^2+1^2}} = \\pm\\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}}$']
  ),
];

// =========================================================================
// TYPE 84: ডট ও ক্রস গুণন (5 Verified Varsity MCQs)
// =========================================================================
const T84_QUESTIONS: GeneratedQuestion[] = [
  q(
    'm02-t84-01', 84, 2, 'ডট = 0 থেকে β', 'BUP FST 24-25',
    'যদি $\\vec{A} = 2\\hat{i} + 4\\hat{j} + 5\\hat{k}$ এবং $\\vec{B} = \\hat{i} - \\beta\\hat{j} + 10\\hat{k}$ ভেক্টরদ্বয় পরস্পর লম্ব হয় তবে $\\beta$ এর মান কত?',
    ['$12$', '$-12$', '$13$', '$-13$'], 2,
    '$\\vec{A}\\cdot\\vec{B} = 0$',
    '$2 - 4\\beta + 50 = 0 \\Rightarrow 4\\beta = 52 \\Rightarrow \\beta = 13$!',
    ['$2(1) + 4(-\\beta) + 5(10) = 0$', '$4\\beta = 52 \\Rightarrow \\beta = 13$']
  ),
  q(
    'm02-t84-02', 84, 0, 'tanθ = ক্রস / ডট', 'GST A 20-21',
    'দুটি ভেক্টর $\\vec{u}$ এবং $\\vec{v}$ এর মধ্যবর্তী কোণ কত হলে $\\vec{u} \\cdot \\vec{v} = 9$ এবং $|\\vec{u} \\times \\vec{v}| = 3\\sqrt{3}$ হবে?',
    ['$\\frac{\\pi}{3}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{6}$', '$\\frac{2\\pi}{3}$'], 2,
    '$\\tan\\theta = \\frac{|\\vec{u}\\times\\vec{v}|}{\\vec{u}\\cdot\\vec{v}}$',
    'ক্রস $\\div$ ডট $= \\frac{3\\sqrt{3}}{9} = \\frac{1}{\\sqrt{3}} \\Rightarrow 30^\\circ = \\frac{\\pi}{6}$!',
    ['$\\tan\\theta = \\frac{3\\sqrt{3}}{9} = \\frac{1}{\\sqrt{3}} \\Rightarrow \\theta = \\frac{\\pi}{6}$']
  ),
  q(
    'm02-t84-03', 84, 1, '|A×B| ফাস্ট None চেক', 'JU A 20-21 SET C',
    'ভেক্টর $\\vec{A} = 2\\hat{i} + 4\\hat{j} - 5\\hat{k}$ এবং $\\vec{B} = \\hat{i} + 2\\hat{j} + 3\\hat{k}$ দেওয়া আছে। তাহলে $|\\vec{A} \\times \\vec{B}|$ এর মান কোনটি?',
    ['$5$', '$9$', '$7$', 'None'], 3,
    '$|\\vec{A}\\times\\vec{B}| \\ge |(\\vec{A}\\times\\vec{B})_x|$',
    'শুধু $\\hat{i}$-উপাংশই $12+10 = 22$, তাই মান $11\\sqrt{5}\\approx 24.6$ — কোনো অপশনেই নেই!',
    ['$\\vec{A}\\times\\vec{B} = 22\\hat{i} - 11\\hat{j}$', '$|\\vec{A}\\times\\vec{B}| = \\sqrt{22^2+(-11)^2} = 11\\sqrt{5} \\Rightarrow$ None']
  ),
  q(
    'm02-t84-04', 84, 2, 'ডট = 0 থেকে m', 'DU A 13-14',
    'যদি $\\vec{A} = 2\\hat{i} + 3\\hat{j} - 5\\hat{k}$ এবং $\\vec{B} = m\\hat{i} + 2\\hat{j} + 10\\hat{k}$ তবে $m$-এর মান কত হলে ভেক্টরদ্বয় পরস্পরের উপর লম্ব হবে?',
    ['$12$', '$20$', '$22$', '$120$'], 2,
    '$\\vec{A}\\cdot\\vec{B} = 0$',
    '$2m + 6 - 50 = 0 \\Rightarrow 2m = 44 \\Rightarrow m = 22$!',
    ['$2m + 3(2) + (-5)(10) = 0$', '$2m = 44 \\Rightarrow m = 22$']
  ),
  q(
    'm02-t84-05', 84, 2, 'অশূন্য স্কেলারের গুণফল', 'JU A 17-18 SET 5',
    'দুটি স্কেলার রাশির কোনোটির মান শূন্য না হলে এদের গুণফল কখনো—',
    ['শূন্য হয় না', 'শূন্য হয়', 'A ও B উভয়েই হয়', 'কোনটিই নয়'], 0,
    '$a \\neq 0,\\; b \\neq 0 \\implies ab \\neq 0$',
    'ভেক্টরের গুণ ০ হতে পারে, কিন্তু দুটি অশূন্য স্কেলারের গুণফল কখনোই শূন্য হয় না!',
    ['$a \\neq 0$ এবং $b \\neq 0$ হলে $ab \\neq 0$']
  ),
];

// =========================================================================
// TYPE 85: অভিক্ষেপ ও উপাংশ (4 Verified Varsity MCQs)
// =========================================================================
const T85_QUESTIONS: GeneratedQuestion[] = [
  q(
    'm02-t85-01', 85, 0, 'স্কেলার অভিক্ষেপ (হরে রুট)', 'CU A 25-26',
    'যদি $\\vec{x} = 2\\hat{i} + 4\\hat{j} - 6\\hat{k}$ ও $\\vec{y} = 3\\hat{i} + 5\\hat{j} - 7\\hat{k}$ হয়, তবে $\\vec{y}$ ভেক্টরের উপর $\\vec{x}$ ভেক্টরের স্কেলার অভিক্ষেপ কত?',
    ['$\\frac{68}{\\sqrt{83}}$', '$-\\frac{68}{\\sqrt{83}}$', '$\\frac{68}{83}$', '$-\\frac{68}{83}$'], 0,
    '$\\frac{\\vec{x}\\cdot\\vec{y}}{|\\vec{y}|}$',
    'যার উপর ($\\vec{y}$) তার মান $\\sqrt{83}$ নিচে (রুটসহ!), ডট $= +68$!',
    ['$\\vec{x}\\cdot\\vec{y} = 6 + 20 + 42 = 68$', '$|\\vec{y}| = \\sqrt{9+25+49} = \\sqrt{83} \\Rightarrow \\frac{68}{\\sqrt{83}}$']
  ),
  q(
    'm02-t85-02', 85, 0, 'A-এর উপর B-এর অভিক্ষেপ', 'KhU A 19-20',
    '$\\vec{A} = \\sqrt{3}\\hat{i} + \\hat{j} + \\hat{k}$ এবং $\\vec{B} = \\sqrt{3}\\hat{i} + 3\\hat{j} - 2\\hat{k}$ হলে, $\\vec{A}$ ভেক্টরের উপর $\\vec{B}$ ভেক্টরের অভিক্ষেপ হবে কোনটি?',
    ['$\\frac{1}{2}$', '$1$', '$\\frac{4}{\\sqrt{5}}$', '$\\frac{\\sqrt{5}}{4}$'], 2,
    '$\\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}|}$',
    'ডট $= 3+3-2 = 4$ এবং নিচে $|\\vec{A}| = \\sqrt{3+1+1} = \\sqrt{5}$!',
    ['$\\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}|} = \\frac{3+3-2}{\\sqrt{3+1+1}} = \\frac{4}{\\sqrt{5}}$']
  ),
  q(
    'm02-t85-03', 85, 0, 'ঋণাত্মক লম্ব অভিক্ষেপ', 'KhU A 17-18',
    '$\\vec{A} = 2\\hat{i} - 2\\hat{j} + \\hat{k}$ এবং $\\vec{B} = 6\\hat{i} + 7\\hat{j} - 6\\hat{k}$ হলে, $\\vec{B}$ এর উপর $\\vec{A}$ এর লম্ব অভিক্ষেপ কত?',
    ['$-\\frac{8}{3}$', '$-\\frac{8}{11}$', '$\\frac{8}{11}$', '$\\frac{8}{3}$'], 1,
    '$\\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|}$',
    'ডট $= 12-14-6 = -8$ আর নিচে $|\\vec{B}| = \\sqrt{121} = 11$!',
    ['$\\frac{12-14-6}{\\sqrt{36+49+36}} = \\frac{-8}{\\sqrt{121}} = -\\frac{8}{11}$']
  ),
  q(
    'm02-t85-04', 85, 1, 'লম্ব অক্ষে উপাংশ = 0', 'JU A 19-20 SET P',
    '$10\\text{ N}$ মানের একটি বল $X$-অক্ষ বরাবর ক্রিয়া করলে $Y$-অক্ষ বরাবর এর উপাংশ হবে—',
    ['$10\\text{ N}$', '$5\\text{ N}$', '$8.66\\text{ N}$', '$0\\text{ N}$'], 3,
    '$F_y = F\\cos 90^\\circ = 0$',
    '$X$ ও $Y$ অক্ষ পরস্পর লম্ব ($90^\\circ$), তাই উপাংশ ১ সেকেন্ডেই $0\\text{ N}$!',
    ['$Y$-অক্ষ বরাবর উপাংশ $= 10\\cos 90^\\circ = 0\\text{ N}$']
  ),
];

// =========================================================================
// TYPE 86: ভেক্টর যোগ-বিয়োগ, জ্যামিতি ও সমতলীয় শর্ত (5 Verified Varsity MCQs)
// =========================================================================
const T86_QUESTIONS: GeneratedQuestion[] = [
  q(
    'm02-t86-01', 86, 0, 'সমতলীয় v2 - v1 হ্যাক', 'KhU Unit-A 2025-26',
    '$\\lambda$ এর মান কত হলে, $2\\hat{i} + \\hat{j} - \\hat{k}$, $3\\hat{i} - 2\\hat{j} + 4\\hat{k}$ এবং $\\hat{i} - 3\\hat{j} + \\lambda\\hat{k}$ ভেক্টর তিনটি একই সমতলে থাকে?',
    ['$5$', '$7$', '$35$', '$-5$'], 0,
    '$\\vec{v}_2 - \\vec{v}_1 = \\vec{v}_3$ (বা নির্ণায়ক $=0$)',
    'নির্ণায়ক লাগবে না — ২য় থেকে ১ম বিয়োগ করলেই $(1, -3, 5)$ মেলে, তাই $\\lambda = 5$!',
    ['$\\vec{v}_2 - \\vec{v}_1 = (3-2, -2-1, 4+1) = (1, -3, 5)$', 'তুলনা করে $\\lambda = 5$ (অথবা $-7\\lambda+35=0 \\Rightarrow \\lambda=5$)']
  ),
  q(
    'm02-t86-02', 86, 1, 'সুষম ষড়ভুজ = 3 AD', 'KhU B Unit 24-25',
    '$ABCDEF$ একটি সুষম ষড়ভুজ হলে $\\overrightarrow{AB}+\\overrightarrow{AC}+\\overrightarrow{AD}+\\overrightarrow{AE}+\\overrightarrow{AF} = ?$',
    ['$3\\overrightarrow{AD}$', '$2\\overrightarrow{AD}$', '$\\frac{3}{2}\\overrightarrow{AD}$', 'কোনোটিই নয়'], 0,
    '$(\\overrightarrow{AB}+\\overrightarrow{AE})+(\\overrightarrow{AC}+\\overrightarrow{AF})+\\overrightarrow{AD} = 3\\overrightarrow{AD}$',
    'সুষম ষড়ভুজে দুই জোড়া মিলে দুটি $\\overrightarrow{AD}$, আর মাঝেরটি মিলে মোট $3\\overrightarrow{AD}$!',
    ['$\\overrightarrow{AB}+\\overrightarrow{AE} = \\overrightarrow{AD}$ এবং $\\overrightarrow{AC}+\\overrightarrow{AF} = \\overrightarrow{AD}$', 'মোট যোগফল $= \\overrightarrow{AD}+\\overrightarrow{AD}+\\overrightarrow{AD} = 3\\overrightarrow{AD}$']
  ),
  q(
    'm02-t86-03', 86, 0, 'সমতলীয় শর্তে a নির্ণয়', 'JnU A 15-16',
    '$2\\hat{i} + \\hat{j} - \\hat{k}$, $3\\hat{i} - 2\\hat{j} + 4\\hat{k}$ এবং $\\hat{i} - 3\\hat{j} + a\\hat{k}$ ভেক্টর তিনটি সমতলীয় (coplanar) হলে $a$ এর মান কত?',
    ['$-4$', '$3$', '$2$', '$5$'], 3,
    '$\\vec{v}_2 - \\vec{v}_1 = \\vec{v}_3$ (নির্ণায়ক $= 0$)',
    '$\\vec{v}_2 - \\vec{v}_1 = \\hat{i} - 3\\hat{j} + 5\\hat{k}$, তাই ৩ সেকেন্ডেই $a = 5$!',
    ['$(3-2, -2-1, 4-(-1)) = (1, -3, 5) \\Rightarrow a = 5$']
  ),
  q(
    'm02-t86-04', 86, 1, 'ত্রিভুজ মধ্যমা শর্টকাট', 'DU A 13-14',
    '$ABC$ ত্রিভুজের $BC, CA$ ও $AB$ বাহুর মধ্যবিন্দুগুলো যথাক্রমে $D, E$ ও $F$ হলে—',
    [
      '$\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{BC}$',
      '$\\overrightarrow{AD} = \\overrightarrow{AF} + \\overrightarrow{AE}$',
      '$\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{AC}$',
      '$\\overrightarrow{AD} = \\overrightarrow{BE} + \\overrightarrow{CF}$',
    ], 1,
    '$\\overrightarrow{AD} = \\frac{1}{2}(\\overrightarrow{AB}+\\overrightarrow{AC}) = \\overrightarrow{AF}+\\overrightarrow{AE}$',
    'মধ্যমা $= \\frac{1}{2}(\\text{দুই বাহু}) = $ দুই অর্ধেক বাহু ($\\overrightarrow{AF}+\\overrightarrow{AE}$)!',
    ['$2\\overrightarrow{AD} = \\overrightarrow{AB}+\\overrightarrow{AC} = 2\\overrightarrow{AF}+2\\overrightarrow{AE}$', '$\\therefore \\overrightarrow{AD} = \\overrightarrow{AF} + \\overrightarrow{AE}$']
  ),
  q(
    'm02-t86-05', 86, 2, '|2a - b| উপাংশ মান', 'JU A 14-15 SET 3',
    '$\\vec{a} = \\hat{i} + 2\\hat{j} + \\hat{k}$ এবং $\\vec{b} = 3\\hat{i} + \\hat{j} - 4\\hat{k}$ দুটি ভেক্টর রাশি হলে, $|2\\vec{a} - \\vec{b}| = ?$',
    ['$\\sqrt{12}$', '$\\sqrt{13}$', '$\\sqrt{46}$', '$\\sqrt{15}$'], 2,
    '$|2\\vec{a}-\\vec{b}| = \\sqrt{\\sum (2a_i - b_i)^2}$',
    'ট্রিপলেট $(2-3, 4-1, 2+4) = (-1, 3, 6) \\Rightarrow \\sqrt{1+9+36} = \\sqrt{46}$!',
    ['$2\\vec{a}-\\vec{b} = (-1, 3, 6)$', '$|2\\vec{a}-\\vec{b}| = \\sqrt{1 + 9 + 36} = \\sqrt{46}$']
  ),
];

export const CH02_VECTOR_GENERATORS: Record<number, TypeGenerator> = {
  82: () => T82_QUESTIONS,
  83: () => T83_QUESTIONS,
  84: () => T84_QUESTIONS,
  85: () => T85_QUESTIONS,
  86: () => T86_QUESTIONS,
};

export { CH02_VECTOR_SMART_GENERATORS };
