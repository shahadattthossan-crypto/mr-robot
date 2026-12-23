# Zero-Confusion `বিস্তারিত জানুন` Drawer Instruction (Chemistry · Physics · Higher Math)

This constitution governs the collapsible **`বিস্তারিত জানুন`** drawer of EVERY `StudyTypeItem` across **Chemistry (`src/chemistry/`)**, **Physics (`src/physics/`)**, and **Higher Math (`src/math/`)**.

Goal: Keep the collapsed upfront `TypeCard` ultra-clean (**≤ 10-second scan**), while making **`বিস্তারিত জানুন`** a **100% self-contained, zero-confusion, point-by-point summary** so any student who clicks it leaves with ZERO doubts and ZERO surprise topics in the Varsity MCQ deck.

---

## 1. The 5 Non-Negotiable Zero-Confusion Rules

1. **100% MCQ-to-Drawer Coverage (No Surprise Questions)**:
   - Before finalizing any `StudyTypeItem`, audit every MCQ in that Type's Varsity deck.
   - Every essential formula, symbol meaning, exception, reagent, special case, constant, or conceptual distinction tested by those MCQs MUST appear concisely inside `বিস্তারিত জানুন` (`mustKnowSummary`, `shortcutBreakdown`, `whenAndUnits`, or `referenceTable`).
2. **Point-by-Point Micro-Summary (`mustKnowSummary`) — Zero Walls of Text**:
   - Provide **3–6 crisp bullet points** in `mustKnowSummary` (rendered at the very top of `বিস্তারিত জানুন`).
   - Each bullet MUST start with a bold 2–4 word topic cue (`**টপিক:** ...`) followed by 1 concise, crystal-clear line.
   - Explain *what* each symbol/rule means and *why* it matters — short enough to scan in 20 seconds, clear enough to remove all confusion.
3. **Side-by-Side Confusion Busters ("X বনাম Y — গুলিয়ে ফেলো না")**:
   - Whenever two concepts, ions, formulas, or signs look similar, state BOTH side-by-side in one bullet:
     - Chemistry: `$EN$ সর্বোচ্চ $F$ বনাম $EA$ সর্বোচ্চ $Cl$`; `শক্তিশালী H-বন্ধন $HF$ বনাম সর্বোচ্চ স্ফুটনাঙ্ক $H_2O$`; `শক্তিশালী লিগ্যান্ড ($CN^-, CO$) লো-স্পিন বনাম দুর্বল ($H_2O, Cl^-$) হাই-স্পিন`; `$d$-অরবিটাল $5$টি বনাম সর্বোচ্চ $e^-$ $10$টি`.
     - Physics: `গড় দ্রুতি বনাম গড় বেগ`; `শ্রেণি ($I$ স্থির $\Rightarrow P \propto R$) বনাম সমান্তরাল ($V$ স্থির $\Rightarrow P \propto 1/R$)`; `স্থির তাপমাত্রা বনাম রুদ্ধতাপীয়`; `উচ্চতা $g_h$ বনাম গভীরতা $g_d$`.
     - Higher Math: `$|kA| = k^n|A|$ বনাম $kA$`; `$\sin^{-1}$ রেঞ্জ $[-\frac{\pi}{2},\frac{\pi}{2}]$ বনাম $\cos^{-1}$ রেঞ্জ $[0,\pi]$`; `উপবৃত্ত ($e<1$) বনাম অধিবৃত্ত ($e>1$)`; `স্পর্শক বনাম অভিলম্বের ঢাল`.
4. **Compact Reference Table Rule (`referenceTable`)**:
   - Whenever a Type covers **≥ 4 parallel items, cases, trends, reagents, or formulas** (e.g., flame colors, VSEPR shapes, oxoacids, purification methods, strong/weak ligands, color codes, SI units, trig ratios, conic elements), include a compact `referenceTable` inside `বিস্তারিত জানুন`.
5. **100% Valid KaTeX Across Every Drawer Field**:
   - Every `$...$` inside `mustKnowSummary`, `shortcutBreakdown`, `whenAndUnits`, `backgroundConcept`, `referenceTable` (`title`, `headers`, `rows[].cells`), `solvedExamples` (`problem`, `steps[].label`, `steps[].content`, `answer`), `varsityTrap`, and `writtenTip` MUST render cleanly in KaTeX with zero raw `$` leaks or control-character escapes.

---

## 2. Exact Section Order Inside `বিস্তারিত জানুন`

| Order | Field | Section Heading | Target Style & Cap |
| :---: | :--- | :--- | :--- |
| 1 | `mustKnowSummary` | **কনফিউশন-মুক্ত কুইক সামারি (যা না পড়লেই নয়)** | **3–6 short bold-cued bullets** — must-know essentials + X vs Y confusion busters |
| 2 | `shortcutBreakdown` | **শর্টকাট ও টেকনিকের বিস্তারিত** | **2–4 numbered steps** — exact exam-hall calculation flow |
| 3 | `whenAndUnits` | **কখন/শর্ত, বিকারক ও ব্যতিক্রম** (Chem) / **কখন/শর্ত ও একক** (Phy/Math) | **2–5 crisp bullets** — conditions, units, reagents, exceptions |
| 4 | `backgroundConcept` | **ব্যাকগ্রাউন্ড কনসেপ্ট** | **1–3 short lines** — concise "why it works" intuition (≤ 1% theory in Math) |
| 5 | `referenceTable` | Custom KaTeX-enabled table title | Optional compact 3–4 column quick chart for ≥ 4 parallel cases |
| 6 | `solvedExamples` | **আসল ভার্সিটি সমাধান** | **1–2 real past Varsity MCQs** with crisp KaTeX steps + answer |
| 7 | `varsityTrap` | **ভার্সিটি ফাঁদ — সতর্ক থাকো** | **1–2 crisp lines** — #1 mistake students make under 37.5s time pressure |
| 8 | `writtenTip` | **লিখিত টিপস (JnU · CU · SUST)** | Optional 1-line written exam note |

---

## 3. Subject-Specific Priority Checklist

- **Chemistry (`src/chemistry/`)**:
  - Always state **why an exception happens** in ≤ 10 words (e.g., `$d^5/d^{10}$ প্রতিসাম্য`, `$F$-এর ক্ষুদ্র $2p$ বিকর্ষণ`, `ফাঁকা $d$-অরবিটাল নেই`).
  - Always list exact **reagent + precipitate color + solubility condition** (e.g., `$AgCl$ সাদা, $NH_4OH$-এ দ্রবণীয়; $AgI$ গাঢ় হলুদ, অদ্রবণীয়`).
  - Always clarify **acid/base/oxide naming, basicity, and strong vs weak ligands** so no student gets tripped by look-alike formulas.
- **Physics (`src/physics/`)**:
  - Clarify **which quantity is constant** (e.g., constant $V$ vs constant $I$; constant $T$ vs constant $P$; constant volume wire stretching) and exact **SI vs CGS unit conversions**.
  - Clarify **sign conventions & angle definitions** (e.g., vertical vs horizontal angle, $+a$ vs $-a$ in lift, inward vs outward).
- **Higher Math (`src/math/`)**:
  - Keep theory ≤ 1%: focus `mustKnowSummary` on **when each shortcut applies**, **sign/quadrant/domain restrictions**, and **instant special-case values** (`0, 1, -1, π/4, π/2`).

---

## 4. Automated Verification Contract

Every new or edited chapter MUST pass `npx --yes tsx --test src/physics/physics.test.ts` validating:
- Non-empty `mustKnowSummary` (3–6 concise bullets) on every active Type across Chemistry, Physics, and Higher Math.
- Strict KaTeX parsing (`throwOnError: true`) across ALL drawer fields including `mustKnowSummary`, `referenceTable` (`title`, `headers`, `cells`), and `solvedExamples` (`problem`, `steps[].label`, `steps[].content`, `answer`).
- Zero Agri mentions anywhere in Varsity 'A' Unit modules.
