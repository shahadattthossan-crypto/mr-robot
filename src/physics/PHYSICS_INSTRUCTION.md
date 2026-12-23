# Physics Module Instruction (`src/physics/`)

This constitution governs EVERY future Physics chapter added to `src/physics/`.
Target standard: **Bangladesh Varsity 'A' Unit ONLY — `JnU`, `JU`, `RU`, `GST`, `SUST`, `CU`**.
**STRICT PROHIBITION**: ZERO Agri GST tags, filters, tracks, or switches anywhere in Physics.

---

## 1. Core UX Philosophy ("অল্প পড়ে সাথে সাথে টাইপ-ভিত্তিক সলভ → লাগলে বিস্তারিত জানুন")

- **Zero walls of Bengali text upfront**: A student must scan any `TypeCard` in **≤ 10 seconds** (Formulas + 1-line shortcut) and immediately click **`প্র্যাকটিস (৩৭.৫s)`** or **`স্মার্ট প্র্যাকটিস`**.
- **Upfront Card Composition**: ~80% KaTeX math/symbols/numbers + ~20% crisp Bengali with natural English scientific terms (`Velocity`, `Phase`, `Slope`, `Ratio`, `Vector`, `Unit`, `Shortcut`, `Cutoff`).
- **Progressive Disclosure (governed by `src/engine/DETAILS_DRAWER_INSTRUCTION.md`)**: Every explanation of *how* a shortcut works, zero-confusion point-by-point summary (`mustKnowSummary`), when to use it, units, derivations, solved real Varsity examples, and traps MUST stay inside the collapsed **`বিস্তারিত জানুন`** drawer (collapsed by default).

---

## 2. Hard Numeric Length Caps (NEVER EXCEED)

| Field | Location | Hard Cap |
| :--- | :--- | :--- |
| `solvingCards[i].note` | Upfront mini-card | **≤ 12 words** (1 short crisp line) |
| `speedShortcut` | Upfront amber strip | **≤ 18 words** (1 crisp calculator-free line) |
| `mustKnowSummary` | Inside `বিস্তারিত জানুন` (top) | **3–6 short bold-cued bullets** (must-know summary + X vs Y confusion busters) |
| `shortcutBreakdown` | Inside `বিস্তারিত জানুন` | **2–4 short bullet steps** explaining exactly how the shortcut works |
| `whenAndUnits` | Inside `বিস্তারিত জানুন` | **2–4 crisp lines** (conditions + SI/CGS units) |
| `backgroundConcept` | Inside `বিস্তারিত জানুন` | **≤ 3 short lines** (concise derivation / why the formula holds) |
| `varsityTrap` | Inside `বিস্তারিত জানুন` | **≤ 2 crisp lines** |

---

## 3. Varsity 'A' Unit Calculator-Free Question Standard

- **Time budget**: Every MCQ must be solvable in **10–37.5 seconds without a calculator** using exact ratios, powers of 10, special angles (`0°, 30°, 45°, 60°, 90°`), clean Pythagorean triples, or dimensional checks.
- **Sources**: Real past Varsity questions MUST come strictly from the user-provided Question Bank (no fabricated past-year tags). Tag real sources clearly (`[JU 22-23]`, `[RU 21-22]`, `[GST 23-24]`, `[JnU 19-20]`, `[CU 22-23]`, `[SUST 18-19]`).
- **Options**: Always **4 unique options**, zero `NaN` / `undefined`, zero ambiguous duplicates.
- **Post-Answer 3-Part Explanation**:
  1. `formulaUsed`: exact KaTeX formula used.
  2. `whyThisValue`: 1-line reason why this choice is correct.
  3. `steps`: 2–4 short calculator-free arithmetic lines.

---

## 4. 3-Stage Smart Practice Contract (`PHYSICS_SMART_GENERATORS`)

Every quantitative Physics Type MUST ALSO provide a **3-Stage Smart Practice** pattern set (`SmartPatternDef[]`, typically **6–10 distinct sub-patterns** per type) in `src/physics/generators/index.ts` under `PHYSICS_SMART_GENERATORS[typeId]`:

1. **Stage 1 (`core`)**: Student solves 1 fresh parametric question from each sub-pattern (`0/N → N/N`).
2. **Stage 2 (`mistakes`)**: Any pattern answered wrong enters the mistake queue and repeats with **fresh randomized numbers** until cleared.
3. **Completion (`টপিক কভার্ড ✓`)**: Once all `N` core patterns are attempted with `0` remaining mistakes, the type is marked **টপিক কভার্ড ✓**.
4. **Stage 3 (`infinite`)**: Unlocks **Unlimited Infinite Practice** (10-question fresh randomized batches forever).

Rules for `SmartPatternDef.generate(stage, rng)`:
- Use calculator-free clean numbers (exact fractions, powers of 10, neat integer ratios).
- Include unique `signature`, `typeId`, `formulaIndex`, `formulaLabel`, `prompt`, 4 unique `options`, valid `correctIndex`, and 3-part `explanation`.
- Never return `NaN`, `Infinity`, or duplicate options.

---

## 5. Plug-and-Play Checklist for Adding a New Physics Chapter

1. Create `src/physics/data/chXX_slug.ts` exporting `CHXX_META: PhysicsChapterMeta` and `CHXX_TYPES: PhysicsTypeItem[]` (unique sequential Type IDs).
2. Register `CHXX_META` in `PHYSICS_CHAPTERS` and spread `CHXX_TYPES` in `PHYSICS_TYPES` inside `src/physics/data/index.ts`.
3. Create `src/physics/generators/chXX_slug.ts` exporting:
   - Real Varsity unique-deck generators (`TypeGenerator`) for `PHYSICS_GENERATORS`
   - Parametric 3-Stage Smart Practice patterns (`SmartPatternDef[]`) for `PHYSICS_SMART_GENERATORS`
4. Register both in `src/physics/generators/index.ts`.
5. Storage namespace stays isolated at `varsity_phy_v1_*` (`mastery`, `smart`, `mistakes`, `sound`, `theme`).
6. Run `npx --yes tsx --test src/physics/physics.test.ts` and `compile_applet` to verify zero errors.
