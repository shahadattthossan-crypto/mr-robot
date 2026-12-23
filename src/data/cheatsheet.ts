export interface HybridQuickEntry {
  xValue: string;
  hybridization: string;
  geometry: string;
  angle: string;
  examples: string;
}

export interface ElectronegativityEntry {
  element: string;
  value: string;
  note: string;
}

export interface KspRuleEntry {
  saltType: string;
  formula: string;
  unit: string;
  examples: string;
}

export interface LogEntry {
  expr: string;
  value: string;
  tip: string;
}

export const HYBRIDIZATION_QUICK_TABLE: HybridQuickEntry[] = [
  { xValue: 'X = 2', hybridization: 'sp', geometry: 'সরলরৈখিক', angle: '180°', examples: 'BeCl₂, CO₂, C₂H₂' },
  { xValue: 'X = 3', hybridization: 'sp²', geometry: 'ত্রিকোণাকার সমতলীয়', angle: '120°', examples: 'BF₃, BCl₃, C₂H₄' },
  { xValue: 'X = 4 (0 LP)', hybridization: 'sp³', geometry: 'চতুস্তলকীয়', angle: '109.5°', examples: 'CH₄, NH₄⁺, POCl₃' },
  { xValue: 'X = 4 (1 LP)', hybridization: 'sp³', geometry: 'পিরামিডীয়', angle: '107°', examples: 'NH₃, H₃O⁺, PCl₃' },
  { xValue: 'X = 4 (2 LP)', hybridization: 'sp³', geometry: 'কৌণিক (V)', angle: '104.5°', examples: 'H₂O (H₂S = 92°)' },
  { xValue: 'X = 5', hybridization: 'sp³d', geometry: 'TBP / ঢেঁকি / সরলরৈখিক', angle: '90°, 120°', examples: 'PCl₅, SF₄, XeF₂' },
  { xValue: 'X = 6', hybridization: 'sp³d² / d²sp³', geometry: 'অষ্টতলকীয়', angle: '90°', examples: 'SF₆, [Fe(CN)₆]⁴⁻' },
];

export const ELECTRONEGATIVITY_VALUES: ElectronegativityEntry[] = [
  { element: 'F', value: '4.0', note: 'সর্বোচ্চ (পর্যায় সারণিতে)' },
  { element: 'O', value: '3.5', note: '২য় সর্বোচ্চ' },
  { element: 'N / Cl', value: '3.0', note: 'উভয়ের মান সমান (3.0)' },
  { element: 'Br', value: '2.8', note: 'তরল হ্যালোজেন' },
  { element: 'C / S / I', value: '2.5', note: 'তিনটিরই প্রায় 2.5' },
  { element: 'H / P', value: '2.1', note: 'পোলারিটি ΔEN যাচাইয়ে কাজে লাগে' },
];

export const KSP_QUICK_RULES: KspRuleEntry[] = [
  { saltType: 'AB (1:1)', formula: 'Kₛₚ = S²', unit: 'mol²·L⁻²', examples: 'AgCl, BaSO₄, CaSO₄' },
  { saltType: 'AB₂ / A₂B', formula: 'Kₛₚ = 4S³', unit: 'mol³·L⁻³', examples: 'PbCl₂, Mg(OH)₂, Ag₂CrO₄' },
  { saltType: 'AB₃', formula: 'Kₛₚ = 27S⁴', unit: 'mol⁴·L⁻⁴', examples: 'Al(OH)₃, Fe(OH)₃' },
  { saltType: 'A₃B₂', formula: 'Kₛₚ = 108S⁵', unit: 'mol⁵·L⁻⁵', examples: 'Ca₃(PO₄)₂' },
];

export const LOG_VALUES: LogEntry[] = [
  { expr: 'log 1', value: '0.00', tip: '১ এর লগ শূন্য' },
  { expr: 'log 2', value: '0.30', tip: 'সবচেয়ে বেশি কাজে লাগে' },
  { expr: 'log 3', value: '0.48', tip: 'প্রায় 0.477' },
  { expr: 'log 4', value: '0.60', tip: '2 × log 2' },
  { expr: 'log 5', value: '0.70', tip: '1 − log 2' },
  { expr: 'log 6', value: '0.78', tip: 'log 2 + log 3' },
  { expr: 'log 7', value: '0.85', tip: 'প্রায় 0.845' },
  { expr: 'log 8', value: '0.90', tip: '3 × log 2' },
  { expr: 'log 9', value: '0.95', tip: '2 × log 3' },
  { expr: 'log 10', value: '1.00', tip: 'ভিত্তি ১০' },
];
