import React, { useEffect } from 'react';
import { Calculator, X } from 'lucide-react';
import {
  ELECTRONEGATIVITY_VALUES,
  HYBRIDIZATION_QUICK_TABLE,
  KSP_QUICK_RULES,
  LOG_VALUES,
} from '../data/cheatsheet';

interface CheatsheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheatsheetModal: React.FC<CheatsheetModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181715]/80 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cheatsheet-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)]">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Calculator className="h-5 w-5 text-[var(--accent-amber)] shrink-0" aria-hidden="true" />
            <div>
              <h2 id="cheatsheet-title" className="text-lg font-bold leading-snug sm:text-xl">
                ক্যালকুলেটর-ফ্রি চিটশিট (JnU · CU · RU · Agri)
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                সংকরণ, তড়িৎ ঋণাত্মকতা, Kₛₚ ও লগ-এর মুখস্থ মান — পরীক্ষার হলে দ্রুত সমাধানের জন্য
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="চিটশিট বন্ধ করুন"
            className="rounded-lg p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-5 py-5 space-y-7 sm:px-6 sm:py-6">
          {/* Section 1: Hybridization Master Table */}
          <section>
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[17px] font-semibold text-[var(--accent-sage)]">
                ১. সংকরণ ও বন্ধন কোণ শর্টকাট টেবিল
              </h3>
              <span className="font-chem text-sm text-[var(--text-secondary)]">
                X = ½(V + M − C + A)
              </span>
            </div>
            <div className="overflow-x-auto rounded-lg border border-[var(--border-hairline)]">
              <table className="w-full border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-sm text-[var(--text-secondary)]">
                    <th className="px-3.5 py-2.5 font-semibold">X মান</th>
                    <th className="px-3.5 py-2.5 font-semibold">সংকরণ</th>
                    <th className="px-3.5 py-2.5 font-semibold">আকৃতি</th>
                    <th className="px-3.5 py-2.5 font-semibold">বন্ধন কোণ</th>
                    <th className="px-3.5 py-2.5 font-semibold">উদাহরণ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {HYBRIDIZATION_QUICK_TABLE.map((row) => (
                    <tr key={row.xValue}>
                      <td className="px-3.5 py-2 font-chem font-semibold text-[var(--text-primary)] whitespace-nowrap">
                        {row.xValue}
                      </td>
                      <td className="px-3.5 py-2 font-chem font-semibold text-[var(--accent-amber)] whitespace-nowrap">
                        {row.hybridization}
                      </td>
                      <td className="px-3.5 py-2 text-[var(--text-secondary)]">{row.geometry}</td>
                      <td className="px-3.5 py-2 font-chem text-[var(--text-primary)] whitespace-nowrap">
                        {row.angle}
                      </td>
                      <td className="px-3.5 py-2 text-[var(--text-secondary)]">{row.examples}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2: Electronegativity Values */}
          <section>
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[17px] font-semibold text-[var(--accent-amber)]">
                ২. তড়িৎ ঋণাত্মকতার মান (পোলারিটি ও H-বন্ধন)
              </h3>
              <span className="text-sm text-[var(--text-secondary)]">
                ΔEN &gt; 1.9 আয়নিক · 0.5–1.9 পোলার সমযোজী
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {ELECTRONEGATIVITY_VALUES.map((item) => (
                <div
                  key={item.element}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-chem text-[16px] font-semibold text-[var(--text-primary)]">
                      {item.element}
                    </span>
                    <span className="font-chem text-lg font-bold text-[var(--accent-amber)] tabular-nums">
                      {item.value}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{item.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Ksp Quick Rules */}
          <section>
            <h3 className="mb-3 text-[17px] font-semibold text-[var(--accent-sage)]">
              ৩. দ্রাব্যতা গুণফল (Kₛₚ) ও একক কুইক চার্ট
            </h3>
            <div className="overflow-x-auto rounded-lg border border-[var(--border-hairline)]">
              <table className="w-full border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-sm text-[var(--text-secondary)]">
                    <th className="px-4 py-2.5 font-semibold">লবণের ধরন</th>
                    <th className="px-4 py-2.5 font-semibold">সূত্র</th>
                    <th className="px-4 py-2.5 font-semibold">একক</th>
                    <th className="px-4 py-2.5 font-semibold">উদাহরণ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {KSP_QUICK_RULES.map((r) => (
                    <tr key={r.saltType}>
                      <td className="px-4 py-2.5 font-chem font-semibold text-[var(--text-primary)] whitespace-nowrap">
                        {r.saltType}
                      </td>
                      <td className="px-4 py-2.5 font-chem font-semibold text-[var(--accent-sage)] whitespace-nowrap">
                        {r.formula}
                      </td>
                      <td className="px-4 py-2.5 font-chem text-sm text-[var(--accent-amber)] whitespace-nowrap">
                        {r.unit}
                      </td>
                      <td className="px-4 py-2.5 text-[var(--text-secondary)]">{r.examples}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 4: Log Values */}
          <section>
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[17px] font-semibold text-[var(--accent-terracotta)]">
                ৪. মুখস্থ রাখার লগ মান (pH ও Kₛₚ হিসাবের জন্য)
              </h3>
              <span className="font-chem text-sm text-[var(--text-secondary)]">
                [H⁺] = a × 10⁻ⁿ ⇒ pH = n − log a
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {LOG_VALUES.map((item) => (
                <div
                  key={item.expr}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-chem text-sm font-medium text-[var(--text-secondary)]">
                      {item.expr}
                    </span>
                    <span className="font-chem text-[17px] font-semibold text-[var(--text-primary)] tabular-nums">
                      {item.value}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{item.tip}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-5 py-3 sm:px-6">
          <span className="text-sm text-[var(--text-secondary)]">
            টিপস: Esc চেপে যেকোনো সময় বন্ধ করা যাবে
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] cursor-pointer"
          >
            পড়ায় ফিরে যাও
          </button>
        </div>
      </div>
    </div>
  );
};
