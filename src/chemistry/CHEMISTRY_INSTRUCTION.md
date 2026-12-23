# Chemistry Module Instruction (`src/chemistry/`)

This constitution governs EVERY Chemistry chapter and refactored TypeCard in `src/chemistry/`.
Target standard: **Bangladesh Varsity 'A' Unit ONLY — `JnU`, `JU`, `RU`, `GST`, `SUST`, `CU`**.
**STRICT PROHIBITION**: ZERO Agri GST tags, filters, tracks, or switches anywhere in Chemistry.

---

## 1. Core UX Philosophy ("অল্প দেখে দ্রুত সলভ → না বুঝলে `বিস্তারিত জানুন`")

- **Zero walls of Bengali text upfront**: Students must NEVER feel intimidated when opening a chapter.
- **Upfront Collapsed Card (10-second scan)**:
  - Show ONLY the exact solving weapon needed to crack that MCQ type fast:
    1. **1–3 `solvingCards` mini-cards**: core KaTeX formula, reaction, periodic trend, order, or solving rule + max 1-line `note` (**≤ 12 words**).
    2. **1 amber `speedShortcut` strip**: crisp 10-second solve trick or mnemonic (**≤ 18 words**).
    3. Action buttons: **`প্র্যাকটিস (৩৭.৫s)`**, **`স্মার্ট প্র্যাকটিস`** (when parametric patterns exist), and **`বিস্তারিত জানুন`**.
- **Collapsed `বিস্তারিত জানুন` Drawer (opens ONLY on click — governed by `src/engine/DETAILS_DRAWER_INSTRUCTION.md`)**:
  - MUST be **100% self-contained and zero-confusion**: every concept, reagent, exception reason, naming rule, or formula tested in that Type's Varsity MCQs MUST be concisely summarized in bullet points inside `mustKnowSummary` + `whenAndUnits` + `referenceTable` so no student gets confused or surprised.

---

## 2. Hard Numeric Length Caps (NEVER EXCEED)

| Field | Location | Hard Cap |
| :--- | :--- | :--- |
| `solvingCards[i].note` | Upfront mini-card | **≤ 12 words** (1 short line) |
| `speedShortcut` | Upfront amber strip | **≤ 18 words** (1 crisp line) |
| `mustKnowSummary` | Inside `বিস্তারিত জানুন` (top) | **3–6 crisp bold-cued bullets** (must-know summary + X vs Y confusion busters) |
| `shortcutBreakdown` | Inside `বিস্তারিত জানুন` | **2–4 crisp steps** showing how the solving rule works |
| `whenAndUnits` | Inside `বিস্তারিত জানুন` | **2–5 crisp lines** (reagents, conditions, exceptions) |
| `backgroundConcept` | Inside `বিস্তারিত জানুন` | **≤ 3 short lines** (core mechanism / why the trend or exception occurs) |
| `varsityTrap` | Inside `বিস্তারিত জানুন` | **≤ 2 crisp lines** |

---

## 3. Real Varsity Question Bank + 3-Stage Smart Practice

- **Verified Varsity Bank (`CHEMISTRY_GENERATORS`)**: Every past question comes strictly from verified `JnU`, `JU`, `RU`, `GST`, `SUST`, `CU` Question Banks. Never alter verified options or answers; always keep 4 unique options and a 3-part `explanation`.
- **3-Stage Smart Practice (`CHEMISTRY_SMART_GENERATORS`)**:
  - Quantitative and rule-based types provide `SmartPatternDef[]` (typically 6–10 sub-patterns per type).
  - **Stage 1 (`core`)** → **Stage 2 (`mistakes`)** → **টপিক কভার্ড ✓** → **Stage 3 (`infinite`)**.
- **Isolated Storage**: `varsity_chem_v1_*` (`mastery`, `smart`, `mistakes`, `sound`, `theme`).
