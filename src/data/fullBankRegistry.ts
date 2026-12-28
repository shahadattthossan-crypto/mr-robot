import { CHEMISTRY_FULL_BANK_REGISTRY } from '../chemistry/fullBank/registry';
import type { StudySubjectId } from '../engine/types';
import { MATH_FULL_BANK_REGISTRY } from '../math/fullBank/registry';
import { PHYSICS_FULL_BANK_REGISTRY } from '../physics/fullBank/registry';
import type { FullBankChapterMeta } from '../physics/fullBank/types';

export function getFullBankRegistryForSubject(
  subject: StudySubjectId
): readonly FullBankChapterMeta[] {
  if (subject === 'physics') return PHYSICS_FULL_BANK_REGISTRY;
  if (subject === 'math') return MATH_FULL_BANK_REGISTRY;
  if (subject === 'chemistry') return CHEMISTRY_FULL_BANK_REGISTRY;
  return [];
}

export function hasFullBankForSubject(subject: StudySubjectId): boolean {
  return getFullBankRegistryForSubject(subject).length > 0;
}

export function getFullBankChaptersByPaper(
  subject: StudySubjectId,
  paper: 1 | 2
): FullBankChapterMeta[] {
  return getFullBankRegistryForSubject(subject).filter((c) => c.paper === paper);
}

export function getFullBankMetaByChapterId(
  subject: StudySubjectId,
  chapterId: string | null | undefined
): FullBankChapterMeta | null {
  if (!chapterId) return null;
  return getFullBankRegistryForSubject(subject).find((c) => c.chapterId === chapterId) ?? null;
}
