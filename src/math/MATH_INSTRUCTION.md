# Higher Math Module Instruction (`src/math/`)

This constitution governs EVERY future Higher Math chapter added to `src/math/`.
Target standard: **Bangladesh Varsity 'A' Unit ONLY — `JnU`, `JU`, `RU`, `GST`, `SUST`, `CU`**.
**STRICT PROHIBITION**: ZERO Agri GST tags, filters, tracks, or switches anywhere in Higher Math.

---

## 1. Core UX Philosophy ("৯৯% সূত্র, শর্টকাট ও ফাস্ট ক্যালকুলেশন → ১% এর কম থিওরি")

- **99% Formula + Shortcuts + Fast Calculation Mandate**: Higher Math chapters MUST focus almost exclusively on formulas, 5–10 second Varsity exam-hall shortcuts (replacing long textbook derivations/formulas with direct instant tricks), and calculator-free fast calculation patterns. Keep theory to **≤ 1%** (only a single crisp geometric/algebraic intuition line inside the collapsed drawer when strictly useful).
- **Exact Same Structure as Physics**: Upfront Formula Solving Cards + 10-Second Speed Shortcut strip → Immediate **`প্র্যাকটিস (৩৭.৫s)`** & **`স্মার্ট প্র্যাকটিস`** → Collapsed **`বিস্তারিত জানুন`** drawer (shortcut breakdown, fast-calc conditions, quick solved Varsity examples, and traps).
- **Upfront Card Composition**: ~85–90% KaTeX formulas/shortcuts/identities + ~10–15% ultra-crisp Bengali with natural English math terms (`Slope`, `Intercept`, `Centroid`, `Locus`, `Perpendicular`, `Bisector`, `Shortcut`).
- **Progressive Disclosure (governed by `src/engine/DETAILS_DRAWER_INSTRUCTION.md`)**: Zero-confusion point-by-point summary (`mustKnowSummary`), step-by-step shortcut breakdowns, quick condition checks, solved real Varsity examples, and exam traps MUST live strictly inside the collapsed **`বিস্তারিত জানুন`** drawer.

---

## 2. Hard Numeric Length Caps (NEVER EXCEED)

| Field | Location | Hard Cap |
| :--- | :--- | :--- |
| `solvingCards[i].note` | Upfront mini-card | **≤ 12 words** (1 short crisp fast-calc trigger) |
| `speedShortcut` | Upfront amber strip | **≤ 18 words** (1 razor-sharp 5–10 sec exam trick) |
| `mustKnowSummary` | Inside `বিস্তারিত জানুন` (top) | **3–6 short bold-cued bullets** (must-know conditions, sign/domain rules & X vs Y confusion busters) |
| `shortcutBreakdown` | Inside `বিস্তারিত জানুন` | **2–4 short bullet steps** showing the exact fast shortcut / mental math flow |
| `whenAndUnits` | Inside `বিস্তারিত জানুন` | **2–4 crisp lines** (sign rules, quadrant rules, special fast-calc cases) |
| `backgroundConcept` | Inside `বিস্তারিত জানুন` | **≤ 3 short lines** (ultra-minimal ≤ 1% formula-link / shortcut basis — NO textbook theory) |
| `varsityTrap` | Inside `বিস্তারিত জানুন` | **≤ 2 crisp lines** |

---

## 3. Varsity 'A' Unit Calculator-Free Fast-Calculation Standard

- **Time budget**: Every MCQ must be solvable in **5–30 seconds without a calculator** using direct shortcut formulas, shift-to-origin determinants, option back-substitution, sign/quadrant checks, or coefficient-swap tricks.
- **Sources**: Real past Varsity questions MUST come strictly from the user-provided Question Bank (never invent past-year tags; zero Agri/written/image-only/off-topic questions).
- **Options**: Always **4 unique options**, zero `NaN` / `undefined`.
- **Post-Answer 3-Part Explanation**:
  1. `formulaUsed`: exact KaTeX shortcut formula (not bloated textbook derivation).
  2. `whyThisValue`: 1-line fast-calculation insight.
  3. `steps`: 2–4 short mental-math / shortcut steps.

---

## 4. 3-Stage Smart Practice Contract (`MATH_SMART_GENERATORS`)

Every Higher Math Type MUST provide a **3-Stage Smart Practice** pattern set (`SmartPatternDef[]`, typically **6–10 distinct sub-patterns** per type) in `src/math/generators/index.ts` under `MATH_SMART_GENERATORS[typeId]`:

1. **Stage 1 (`core`)**: Student solves 1 fresh generated question from each sub-pattern (`0/N → N/N`).
2. **Stage 2 (`mistakes`)**: Wrong patterns automatically repeat with **fresh randomized parameters** until answered right.
3. **Completion (`টপিক কভার্ড ✓`)**: Once all `N` core patterns are attempted with `0` mistakes left, the type is marked **টপিক কভার্ড ✓**.
4. **Stage 3 (`infinite`)**: Unlocks **Unlimited Infinite Practice** (10-question fresh randomized batches forever).

---

## 5. Plug-and-Play Checklist for Adding a New Math Chapter

1. Create `src/math/data/chXX_slug.ts` exporting `CHXX_META: MathChapterMeta` and `CHXX_TYPES: MathTypeItem[]`.
2. Register in `MATH_CHAPTERS` and `MATH_TYPES` inside `src/math/data/index.ts`.
3. Create `src/math/generators/chXX_slug.ts` exporting real unique-deck generators (`MATH_GENERATORS`) AND parametric 3-Stage Smart Practice patterns (`MATH_SMART_GENERATORS`).
4. Register both in `src/math/generators/index.ts`.
5. Isolated storage namespace: `varsity_math_v1_*` (`mastery`, `smart`, `mistakes`, `sound`, `theme`).
6. Run unit tests & `compile_applet` before shipping.
