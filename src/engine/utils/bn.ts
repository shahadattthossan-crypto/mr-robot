const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

export function toBnDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function formatBnDecimal(value: number, fractionDigits = 1): string {
  if (!Number.isFinite(value)) return toBnDigits((0).toFixed(fractionDigits));
  return toBnDigits(value.toFixed(fractionDigits));
}

export function formatBnSignedScore(value: number): string {
  if (!Number.isFinite(value) || Object.is(value, -0) || value === 0) {
    return toBnDigits('0.00');
  }
  const abs = Math.abs(value).toFixed(2);
  return value > 0 ? `+${toBnDigits(abs)}` : `−${toBnDigits(abs)}`;
}

export function formatCountdownMmSs(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(totalSeconds) ? totalSeconds : 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  return `${toBnDigits(mm)}:${toBnDigits(ss)}`;
}

export function safePercent(numerator: number, denominator: number): number {
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator <= 0) {
    return 0;
  }
  const pct = Math.round((numerator / denominator) * 100);
  return Math.max(0, Math.min(100, pct));
}

export const OPTION_LETTERS_BN = ['ক', 'খ', 'গ', 'ঘ'] as const;
